package com.smartscreenshot.app.service

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

/**
 * Broadcast receiver that starts the ScreenshotListenerService
 * after the device boots up. Ensures the service keeps running
 * even after a restart.
 */
class BootReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            Log.d("BootReceiver", "Device booted, starting screenshot listener")

            // Check if service should auto-start (user preference)
            val prefs = context.getSharedPreferences("app_prefs", Context.MODE_PRIVATE)
            val autoStart = prefs.getBoolean("auto_start_service", true)

            if (autoStart) {
                val serviceIntent = Intent(context, ScreenshotListenerService::class.java)
                context.startForegroundService(serviceIntent)
            }
        }
    }
}
