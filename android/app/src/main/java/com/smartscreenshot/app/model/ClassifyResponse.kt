package com.smartscreenshot.app.model

/**
 * Response from POST /api/classify
 * Contains the category the text was classified into.
 */
data class ClassifyResponse(
    val category: String    // e.g., "Java", "Jobs", "General"
)
