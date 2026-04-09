package com.smartscreenshot.app

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.Settings
import android.util.Log
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import com.smartscreenshot.app.databinding.ActivityMainBinding
import com.smartscreenshot.app.file.FileManager
import com.smartscreenshot.app.network.ApiClient
import com.smartscreenshot.app.service.ScreenshotListenerService
import com.smartscreenshot.app.ui.KeywordConfigActivity
import com.smartscreenshot.app.ui.ScreenshotListActivity
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * Main Activity - Dashboard for the Smart Screenshot Organizer app.
 * Shows service status, category stats, and provides navigation.
 */
class MainActivity : AppCompatActivity() {

    companion object {
        private const val TAG = "MainActivity"
        private const val PERMISSION_REQUEST_CODE = 100
    }

    private lateinit var binding: ActivityMainBinding
    private lateinit var fileManager: FileManager
    private var isServiceRunning = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        fileManager = FileManager(this)

        // Setup UI click listeners
        setupClickListeners()

        // Request all required permissions
        checkAndRequestPermissions()

        // Check backend connectivity
        checkBackendHealth()
    }

    override fun onResume() {
        super.onResume()
        updateCategoryStats()
        updateServiceStatus()
    }

    private fun setupClickListeners() {
        // Toggle service button
        binding.btnToggleService.setOnClickListener {
            if (isServiceRunning) {
                stopScreenshotService()
            } else {
                startScreenshotService()
            }
        }

        // Navigate to keyword settings
        binding.btnKeywordSettings.setOnClickListener {
            startActivity(Intent(this, KeywordConfigActivity::class.java))
        }

        // Navigate to screenshot list
        binding.btnViewScreenshots.setOnClickListener {
            startActivity(Intent(this, ScreenshotListActivity::class.java))
        }

        // Refresh stats
        binding.btnRefresh.setOnClickListener {
            updateCategoryStats()
            checkBackendHealth()
            Toast.makeText(this, "Refreshed!", Toast.LENGTH_SHORT).show()
        }
    }

    /**
     * Start the screenshot monitoring service.
     */
    private fun startScreenshotService() {
        val intent = Intent(this, ScreenshotListenerService::class.java)
        startForegroundService(intent)
        isServiceRunning = true
        updateServiceStatus()
        Toast.makeText(this, "Screenshot monitoring started", Toast.LENGTH_SHORT).show()
        Log.d(TAG, "Service started")
    }

    /**
     * Stop the screenshot monitoring service.
     */
    private fun stopScreenshotService() {
        val intent = Intent(this, ScreenshotListenerService::class.java)
        stopService(intent)
        isServiceRunning = false
        updateServiceStatus()
        Toast.makeText(this, "Screenshot monitoring stopped", Toast.LENGTH_SHORT).show()
        Log.d(TAG, "Service stopped")
    }

    /**
     * Update the service status indicator on the UI.
     */
    private fun updateServiceStatus() {
        if (isServiceRunning) {
            binding.tvServiceStatus.text = "Service: RUNNING"
            binding.tvServiceStatus.setTextColor(
                ContextCompat.getColor(this, android.R.color.holo_green_dark)
            )
            binding.btnToggleService.text = "Stop Monitoring"
        } else {
            binding.tvServiceStatus.text = "Service: STOPPED"
            binding.tvServiceStatus.setTextColor(
                ContextCompat.getColor(this, android.R.color.holo_red_dark)
            )
            binding.btnToggleService.text = "Start Monitoring"
        }
    }

    /**
     * Update category statistics (number of screenshots per folder).
     */
    private fun updateCategoryStats() {
        val categories = fileManager.getExistingCategories()
        val statsBuilder = StringBuilder()

        if (categories.isEmpty()) {
            statsBuilder.append("No categories yet. Start the service to begin organizing!")
        } else {
            for (category in categories.sorted()) {
                val count = fileManager.getScreenshotsInCategory(category).size
                statsBuilder.append("$category: $count screenshots\n")
            }
        }

        binding.tvCategoryStats.text = statsBuilder.toString().trimEnd()
    }

    /**
     * Check if the backend server is reachable.
     */
    private fun checkBackendHealth() {
        lifecycleScope.launch {
            try {
                val response = withContext(Dispatchers.IO) {
                    ApiClient.apiService.healthCheck()
                }
                if (response.isSuccessful) {
                    binding.tvBackendStatus.text = "Backend: Connected"
                    binding.tvBackendStatus.setTextColor(
                        ContextCompat.getColor(this@MainActivity, android.R.color.holo_green_dark)
                    )
                } else {
                    setBackendOffline()
                }
            } catch (e: Exception) {
                setBackendOffline()
                Log.w(TAG, "Backend not reachable: ${e.message}")
            }
        }
    }

    private fun setBackendOffline() {
        binding.tvBackendStatus.text = "Backend: Offline (using local classification)"
        binding.tvBackendStatus.setTextColor(
            ContextCompat.getColor(this, android.R.color.holo_orange_dark)
        )
    }

    // --- Permissions Handling ---

    private fun checkAndRequestPermissions() {
        val permissionsNeeded = mutableListOf<String>()

        // Notification permission (Android 13+)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
                permissionsNeeded.add(Manifest.permission.POST_NOTIFICATIONS)
            }
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES)
                != PackageManager.PERMISSION_GRANTED) {
                permissionsNeeded.add(Manifest.permission.READ_MEDIA_IMAGES)
            }
        } else {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE)
                != PackageManager.PERMISSION_GRANTED) {
                permissionsNeeded.add(Manifest.permission.READ_EXTERNAL_STORAGE)
            }
        }

        if (permissionsNeeded.isNotEmpty()) {
            ActivityCompat.requestPermissions(
                this,
                permissionsNeeded.toTypedArray(),
                PERMISSION_REQUEST_CODE
            )
        }

        // Request MANAGE_EXTERNAL_STORAGE for Android 11+ (needed to move files)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            if (!Environment.isExternalStorageManager()) {
                val intent = Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION)
                intent.data = Uri.fromParts("package", packageName, null)
                manageStorageLauncher.launch(intent)
            }
        }
    }

    private val manageStorageLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            if (Environment.isExternalStorageManager()) {
                Toast.makeText(this, "Storage permission granted!", Toast.LENGTH_SHORT).show()
            } else {
                Toast.makeText(this, "Storage permission needed to move files", Toast.LENGTH_LONG).show()
            }
        }
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == PERMISSION_REQUEST_CODE) {
            val allGranted = grantResults.all { it == PackageManager.PERMISSION_GRANTED }
            if (allGranted) {
                Toast.makeText(this, "All permissions granted!", Toast.LENGTH_SHORT).show()
            } else {
                Toast.makeText(this, "Some permissions were denied", Toast.LENGTH_LONG).show()
            }
        }
    }
}
