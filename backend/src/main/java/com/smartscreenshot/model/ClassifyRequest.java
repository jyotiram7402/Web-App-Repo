package com.smartscreenshot.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import jakarta.validation.constraints.NotBlank;

/**
 * Request body for the POST /api/classify endpoint.
 * Contains the OCR-extracted text from a screenshot.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClassifyRequest {

    // The text extracted from the screenshot via OCR
    @NotBlank(message = "Text cannot be empty")
    private String text;

    // Optional: original file name of the screenshot
    private String fileName;
}
