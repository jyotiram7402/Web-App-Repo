package com.smartscreenshot.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

/**
 * Represents a keyword-to-category mapping stored in MongoDB.
 * Each document maps a category name to a list of keywords.
 * Example: { category: "Java", keywords: ["spring", "jvm", "multithreading"] }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "keywords")
public class KeywordMapping {

    @Id
    private String id;

    // Category name (e.g., "Java", "Python", "Jobs", "Gym")
    private String category;

    // List of keywords associated with this category
    private List<String> keywords;

    // Constructor without id
    public KeywordMapping(String category, List<String> keywords) {
        this.category = category;
        this.keywords = keywords;
    }
}
