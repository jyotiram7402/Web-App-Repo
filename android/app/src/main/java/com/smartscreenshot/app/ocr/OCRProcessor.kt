package com.smartscreenshot.app.ocr

import android.content.Context
import android.net.Uri
import android.util.Log
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

/**
 * Handles OCR (Optical Character Recognition) using Google ML Kit.
 * ML Kit runs entirely on-device - no internet needed, completely free.
 */
class OCRProcessor(private val context: Context) {

    // ML Kit text recognizer instance (on-device, free)
    private val recognizer = TextRecognition.getClient(TextRecognizerOptions.Builder().build())

    companion object {
        private const val TAG = "OCRProcessor"
    }

    /**
     * Extract text from an image file URI.
     * Uses ML Kit on-device text recognition.
     *
     * @param imageUri URI of the screenshot image
     * @return Extracted text string, or empty string if no text found
     */
    suspend fun extractText(imageUri: Uri): String {
        return suspendCancellableCoroutine { continuation ->
            try {
                // Create InputImage from URI
                val image = InputImage.fromFilePath(context, imageUri)

                // Process the image with ML Kit
                recognizer.process(image)
                    .addOnSuccessListener { result ->
                        // Combine all recognized text blocks
                        val extractedText = result.text
                        Log.d(TAG, "OCR extracted ${extractedText.length} characters")
                        continuation.resume(extractedText)
                    }
                    .addOnFailureListener { e ->
                        Log.e(TAG, "OCR failed: ${e.message}")
                        continuation.resume("") // Return empty on failure
                    }
            } catch (e: Exception) {
                Log.e(TAG, "Error creating InputImage: ${e.message}")
                continuation.resume("")
            }
        }
    }

    /**
     * Clean up resources when no longer needed.
     */
    fun close() {
        recognizer.close()
    }
}
