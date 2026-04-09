package com.smartscreenshot.app.model

/**
 * Represents a keyword-to-category mapping.
 * Used for both local storage and API communication.
 */
data class KeywordMapping(
    val id: String? = null,          // MongoDB ID (null for new entries)
    val category: String,            // Category name (e.g., "Java")
    val keywords: List<String>       // Keywords list (e.g., ["spring", "jvm"])
)
