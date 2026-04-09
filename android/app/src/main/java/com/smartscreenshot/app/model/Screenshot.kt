package com.smartscreenshot.app.model

/**
 * Represents a processed screenshot record from the backend.
 */
data class Screenshot(
    val id: String?,
    val fileName: String,
    val extractedText: String,
    val category: String,
    val createdAt: String?
)
