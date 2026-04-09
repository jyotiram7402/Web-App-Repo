package com.smartscreenshot.app.file

import android.content.Context
import android.os.Environment
import android.util.Log
import java.io.File

/**
 * Manages file operations for organizing screenshots into categorized folders.
 * Creates folders and moves screenshots based on their classified category.
 */
class FileManager(private val context: Context) {

    companion object {
        private const val TAG = "FileManager"
        // Base folder name inside Pictures or DCIM
        private const val BASE_FOLDER = "SmartScreenshots"
    }

    /**
     * Get the base directory for organized screenshots.
     * Creates it if it doesn't exist.
     */
    private fun getBaseDir(): File {
        val picturesDir = Environment.getExternalStoragePublicDirectory(
            Environment.DIRECTORY_PICTURES
        )
        val baseDir = File(picturesDir, BASE_FOLDER)
        if (!baseDir.exists()) {
            baseDir.mkdirs()
            Log.d(TAG, "Created base directory: ${baseDir.absolutePath}")
        }
        return baseDir
    }

    /**
     * Get or create a category folder.
     * Example: /Pictures/SmartScreenshots/Java/
     */
    fun getCategoryDir(category: String): File {
        val categoryDir = File(getBaseDir(), category)
        if (!categoryDir.exists()) {
            categoryDir.mkdirs()
            Log.d(TAG, "Created category directory: ${categoryDir.absolutePath}")
        }
        return categoryDir
    }

    /**
     * Move a screenshot file to the appropriate category folder.
     *
     * @param sourceFile The original screenshot file
     * @param category The category to move it to
     * @return The new file location, or null if move failed
     */
    fun moveToCategory(sourceFile: File, category: String): File? {
        return try {
            val categoryDir = getCategoryDir(category)
            val destFile = File(categoryDir, sourceFile.name)

            // Handle duplicate file names
            val finalDest = if (destFile.exists()) {
                val nameWithoutExt = sourceFile.nameWithoutExtension
                val ext = sourceFile.extension
                val timestamp = System.currentTimeMillis()
                File(categoryDir, "${nameWithoutExt}_${timestamp}.$ext")
            } else {
                destFile
            }

            // Copy file to new location
            sourceFile.copyTo(finalDest, overwrite = false)

            // Delete original after successful copy
            if (finalDest.exists()) {
                sourceFile.delete()
                Log.d(TAG, "Moved ${sourceFile.name} to ${category}/")
                finalDest
            } else {
                Log.e(TAG, "Copy failed for ${sourceFile.name}")
                null
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error moving file: ${e.message}")
            null
        }
    }

    /**
     * Create all default category folders.
     * Called during initial setup.
     */
    fun createDefaultFolders() {
        val defaultCategories = listOf(
            "Java", "Python", "JavaScript", "DevOps",
            "Jobs", "Gym", "General"
        )
        defaultCategories.forEach { category ->
            getCategoryDir(category)
        }
        Log.d(TAG, "Created all default category folders")
    }

    /**
     * Get a list of all category folders that exist.
     */
    fun getExistingCategories(): List<String> {
        val baseDir = getBaseDir()
        return baseDir.listFiles()
            ?.filter { it.isDirectory }
            ?.map { it.name }
            ?: emptyList()
    }

    /**
     * Get all screenshot files in a specific category.
     */
    fun getScreenshotsInCategory(category: String): List<File> {
        val categoryDir = getCategoryDir(category)
        return categoryDir.listFiles()
            ?.filter { it.isFile && it.extension in listOf("png", "jpg", "jpeg", "webp") }
            ?.sortedByDescending { it.lastModified() }
            ?: emptyList()
    }
}
