package com.smartscreenshot.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

/**
 * Represents a processed screenshot stored in MongoDB.
 * Stores the file name, extracted OCR text, assigned category, and timestamp.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "screenshots")
public class Screenshot {

    @Id
    private String id;

    // Original file name of the screenshot
    private String fileName;

    // Text extracted via OCR from the screenshot
    private String extractedText;

    // Category assigned after classification (e.g., "Java", "Jobs", "General")
    private String category;

    // Timestamp when the screenshot was processed
    private LocalDateTime createdAt;

    // Constructor without id (MongoDB auto-generates it)
    public Screenshot(String fileName, String extractedText, String category) {
        this.fileName = fileName;
        this.extractedText = extractedText;
        this.category = category;
        this.createdAt = LocalDateTime.now();
    }
}
