package com.smartscreenshot.app.keyword

import android.content.Context
import android.content.SharedPreferences
import android.util.Log
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.smartscreenshot.app.model.KeywordMapping

/**
 * Manages keyword-to-category mappings locally using SharedPreferences.
 * Provides offline classification capability and syncs with the backend.
 *
 * Classification priority:
 * 1. User-defined keywords (local)
 * 2. Default keywords
 * 3. Fallback: "General"
 */
class KeywordManager(context: Context) {

    companion object {
        private const val TAG = "KeywordManager"
        private const val PREFS_NAME = "keyword_prefs"
        private const val KEY_MAPPINGS = "keyword_mappings"
    }

    private val prefs: SharedPreferences =
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    private val gson = Gson()

    /**
     * Get all stored keyword mappings.
     */
    fun getAllMappings(): List<KeywordMapping> {
        val json = prefs.getString(KEY_MAPPINGS, null) ?: return getDefaultMappings()
        return try {
            val type = object : TypeToken<List<KeywordMapping>>() {}.type
            gson.fromJson(json, type)
        } catch (e: Exception) {
            Log.e(TAG, "Error reading mappings: ${e.message}")
            getDefaultMappings()
        }
    }

    /**
     * Save a list of keyword mappings to local storage.
     */
    fun saveMappings(mappings: List<KeywordMapping>) {
        val json = gson.toJson(mappings)
        prefs.edit().putString(KEY_MAPPINGS, json).apply()
        Log.d(TAG, "Saved ${mappings.size} keyword mappings")
    }

    /**
     * Add or update a single category mapping.
     */
    fun addOrUpdateMapping(mapping: KeywordMapping) {
        val current = getAllMappings().toMutableList()
        // Remove existing mapping for this category
        current.removeAll { it.category.equals(mapping.category, ignoreCase = true) }
        // Add the new/updated mapping
        current.add(mapping)
        saveMappings(current)
    }

    /**
     * Delete a category mapping.
     */
    fun deleteMapping(category: String) {
        val current = getAllMappings().toMutableList()
        current.removeAll { it.category.equals(category, ignoreCase = true) }
        saveMappings(current)
    }

    /**
     * Classify text locally using stored keyword mappings.
     * Used as offline fallback when the backend is unavailable.
     *
     * @param text The OCR-extracted text to classify
     * @return The best matching category, or "General" if no match
     */
    fun classifyLocally(text: String): String {
        val lowerText = text.lowercase()
        val mappings = getAllMappings()

        var bestCategory = "General"
        var bestMatchCount = 0

        // Check each category's keywords against the text
        for (mapping in mappings) {
            var matchCount = 0
            for (keyword in mapping.keywords) {
                if (lowerText.contains(keyword.lowercase())) {
                    matchCount++
                }
            }
            if (matchCount > bestMatchCount) {
                bestMatchCount = matchCount
                bestCategory = mapping.category
            }
        }

        Log.d(TAG, "Local classification: '$bestCategory' (matched $bestMatchCount keywords)")
        return bestCategory
    }

    /**
     * Get default keyword mappings.
     * Used when no custom mappings are stored.
     */
    fun getDefaultMappings(): List<KeywordMapping> {
        return listOf(
            KeywordMapping(
                category = "Java",
                keywords = listOf(
                    "java", "spring", "jvm", "hibernate", "maven", "gradle",
                    "servlet", "jsp", "jdk", "multithreading", "springboot",
                    "spring boot", "jdbc", "jpa", "tomcat", "bean"
                )
            ),
            KeywordMapping(
                category = "Python",
                keywords = listOf(
                    "python", "django", "flask", "pandas", "numpy", "pip",
                    "pytorch", "tensorflow", "jupyter", "matplotlib", "fastapi",
                    "pycharm", "virtualenv", "conda"
                )
            ),
            KeywordMapping(
                category = "Jobs",
                keywords = listOf(
                    "hiring", "apply", "resume", "interview", "salary",
                    "job", "career", "recruiter", "linkedin", "offer",
                    "position", "vacancy", "experience required", "remote work",
                    "full time", "part time", "internship"
                )
            ),
            KeywordMapping(
                category = "Gym",
                keywords = listOf(
                    "workout", "fitness", "exercise", "gym", "protein",
                    "muscle", "cardio", "weight", "bench press", "squat",
                    "deadlift", "nutrition", "calories", "reps", "sets",
                    "bodybuilding", "training"
                )
            ),
            KeywordMapping(
                category = "JavaScript",
                keywords = listOf(
                    "javascript", "react", "nodejs", "node.js", "angular",
                    "vue", "typescript", "npm", "webpack", "express",
                    "nextjs", "next.js", "dom", "es6"
                )
            ),
            KeywordMapping(
                category = "DevOps",
                keywords = listOf(
                    "docker", "kubernetes", "k8s", "jenkins", "ci/cd",
                    "aws", "azure", "terraform", "ansible", "nginx",
                    "deployment", "pipeline", "container"
                )
            )
        )
    }
}
