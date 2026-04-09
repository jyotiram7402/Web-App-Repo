package com.smartscreenshot.app.service

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.ContentResolver
import android.content.Context
import android.content.Intent
import android.database.ContentObserver
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.MediaStore
import android.util.Log
import androidx.core.app.NotificationCompat
import androidx.lifecycle.LifecycleService
import androidx.lifecycle.lifecycleScope
import com.smartscreenshot.app.MainActivity
import com.smartscreenshot.app.R
import com.smartscreenshot.app.file.FileManager
import com.smartscreenshot.app.keyword.KeywordManager
import com.smartscreenshot.app.model.ClassifyRequest
import com.smartscreenshot.app.network.ApiClient
import com.smartscreenshot.app.ocr.OCRProcessor
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import java.io.File

/**
 * Foreground service that monitors for new screenshots.
 * When a new screenshot is detected:
 * 1. Extract text using OCR (ML Kit)
 * 2. Send text to backend for classification (or classify locally)
 * 3. Move screenshot to the appropriate category folder
 */
class ScreenshotListenerService : LifecycleService() {

    companion object {
        private const val TAG = "ScreenshotListener"
        private const val CHANNEL_ID = "screenshot_listener_channel"
        private const val NOTIFICATION_ID = 1001
    }

    private lateinit var ocrProcessor: OCRProcessor
    private lateinit var fileManager: FileManager
    private lateinit var keywordManager: KeywordManager
    private var contentObserver: ContentObserver? = null

    // Track the last processed image to avoid duplicates
    private var lastProcessedUri: String = ""

    override fun onCreate() {
        super.onCreate()
        Log.d(TAG, "Service created")

        // Initialize components
        ocrProcessor = OCRProcessor(this)
        fileManager = FileManager(this)
        keywordManager = KeywordManager(this)

        // Create default category folders
        fileManager.createDefaultFolders()

        // Create notification channel and start foreground
        createNotificationChannel()
        startForeground(NOTIFICATION_ID, createNotification("Monitoring for screenshots..."))

        // Start observing for new screenshots
        startScreenshotObserver()
    }

    /**
     * Register a ContentObserver to watch for new images in MediaStore.
     * This detects screenshots as they are saved to the device.
     */
    private fun startScreenshotObserver() {
        contentObserver = object : ContentObserver(Handler(Looper.getMainLooper())) {
            override fun onChange(selfChange: Boolean, uri: Uri?) {
                super.onChange(selfChange, uri)
                uri?.let { imageUri ->
                    // Avoid processing the same image twice
                    val uriString = imageUri.toString()
                    if (uriString != lastProcessedUri) {
                        lastProcessedUri = uriString
                        handleNewScreenshot(imageUri)
                    }
                }
            }
        }

        // Watch for new images in external storage
        contentResolver.registerContentObserver(
            MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
            true,
            contentObserver!!
        )
        Log.d(TAG, "Screenshot observer registered")
    }

    /**
     * Handle a newly detected screenshot.
     * Runs OCR, classifies, and moves the file.
     */
    private fun handleNewScreenshot(imageUri: Uri) {
        lifecycleScope.launch(Dispatchers.IO) {
            try {
                // Check if this is actually a screenshot
                val filePath = getFilePathFromUri(imageUri)
                if (filePath == null || !isScreenshot(filePath)) {
                    Log.d(TAG, "Not a screenshot, skipping: $filePath")
                    return@launch
                }

                Log.d(TAG, "New screenshot detected: $filePath")
                updateNotification("Processing: ${File(filePath).name}")

                // Step 1: Extract text using OCR
                val extractedText = ocrProcessor.extractText(imageUri)
                if (extractedText.isBlank()) {
                    Log.d(TAG, "No text extracted, moving to General")
                    moveFile(filePath, "General")
                    return@launch
                }

                Log.d(TAG, "Extracted text (${extractedText.length} chars): ${extractedText.take(100)}...")

                // Step 2: Classify the text
                val category = classifyText(extractedText, File(filePath).name)

                // Step 3: Move screenshot to category folder
                moveFile(filePath, category)

                // Show result notification
                updateNotification("Moved to $category: ${File(filePath).name}")
                Log.d(TAG, "Screenshot classified as '$category' and moved")

            } catch (e: Exception) {
                Log.e(TAG, "Error processing screenshot: ${e.message}", e)
                updateNotification("Error processing screenshot")
            }
        }
    }

    /**
     * Classify text using backend API with local fallback.
     * Tries the backend first, falls back to local classification if offline.
     */
    private suspend fun classifyText(text: String, fileName: String): String {
        return try {
            // Try backend classification first
            val response = ApiClient.apiService.classify(ClassifyRequest(text, fileName))
            if (response.isSuccessful && response.body() != null) {
                val category = response.body()!!.category
                Log.d(TAG, "Backend classified as: $category")
                category
            } else {
                // Backend returned error, use local classification
                Log.w(TAG, "Backend error, using local classification")
                keywordManager.classifyLocally(text)
            }
        } catch (e: Exception) {
            // Network error, use local classification (offline fallback)
            Log.w(TAG, "Network error, using local fallback: ${e.message}")
            keywordManager.classifyLocally(text)
        }
    }

    /**
     * Move a screenshot file to the appropriate category folder.
     */
    private fun moveFile(filePath: String, category: String) {
        val sourceFile = File(filePath)
        if (sourceFile.exists()) {
            val result = fileManager.moveToCategory(sourceFile, category)
            if (result != null) {
                Log.d(TAG, "File moved to: ${result.absolutePath}")
            } else {
                Log.e(TAG, "Failed to move file: $filePath")
            }
        }
    }

    /**
     * Get the file path from a MediaStore content URI.
     */
    private fun getFilePathFromUri(uri: Uri): String? {
        return try {
            val projection = arrayOf(MediaStore.Images.Media.DATA)
            contentResolver.query(uri, projection, null, null, null)?.use { cursor ->
                if (cursor.moveToFirst()) {
                    val columnIndex = cursor.getColumnIndexOrThrow(MediaStore.Images.Media.DATA)
                    cursor.getString(columnIndex)
                } else null
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error getting file path: ${e.message}")
            null
        }
    }

    /**
     * Check if the image file is likely a screenshot.
     * Screenshots typically are in the Screenshots folder or have "screenshot" in the name.
     */
    private fun isScreenshot(filePath: String): Boolean {
        val lowerPath = filePath.lowercase()
        return lowerPath.contains("screenshot") ||
               lowerPath.contains("screen_shot") ||
               lowerPath.contains("screenshots") ||
               lowerPath.contains("dcim/screenshots")
    }

    // --- Notification helpers ---

    private fun createNotificationChannel() {
        val channel = NotificationChannel(
            CHANNEL_ID,
            "Screenshot Monitor",
            NotificationManager.IMPORTANCE_LOW
        ).apply {
            description = "Monitors for new screenshots to organize"
        }
        val manager = getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(channel)
    }

    private fun createNotification(text: String): Notification {
        val intent = Intent(this, MainActivity::class.java)
        val pendingIntent = PendingIntent.getActivity(
            this, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("Smart Screenshot Organizer")
            .setContentText(text)
            .setSmallIcon(android.R.drawable.ic_menu_camera)
            .setContentIntent(pendingIntent)
            .setOngoing(true)
            .build()
    }

    private fun updateNotification(text: String) {
        val manager = getSystemService(NotificationManager::class.java)
        manager.notify(NOTIFICATION_ID, createNotification(text))
    }

    override fun onDestroy() {
        super.onDestroy()
        // Unregister observer to prevent leaks
        contentObserver?.let { contentResolver.unregisterContentObserver(it) }
        ocrProcessor.close()
        Log.d(TAG, "Service destroyed")
    }
}
