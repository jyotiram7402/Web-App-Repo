package com.smartscreenshot.app.model

/**
 * Request body sent to POST /api/classify
 * Contains the OCR-extracted text from a screenshot.
 */
data class ClassifyRequest(
    val text: String,       // OCR-extracted text
    val fileName: String?   // Optional: original file name
)
