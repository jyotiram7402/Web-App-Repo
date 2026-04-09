package com.smartscreenshot.controller;

import com.smartscreenshot.model.KeywordMapping;
import com.smartscreenshot.service.KeywordService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * REST Controller for managing keyword mappings.
 * Provides endpoints to create, read, update, and delete keyword-category mappings.
 */
@RestController
@RequestMapping("/api")
public class KeywordController {

    private final KeywordService keywordService;

    public KeywordController(KeywordService keywordService) {
        this.keywordService = keywordService;
    }

    /**
     * GET /api/keywords
     * Fetch all keyword mappings (both default and user-defined).
     */
    @GetMapping("/keywords")
    public ResponseEntity<List<KeywordMapping>> getAllKeywords() {
        return ResponseEntity.ok(keywordService.getAllKeywords());
    }

    /**
     * POST /api/keywords
     * Save a new keyword mapping or update an existing one.
     * Request body: { "category": "Java", "keywords": ["spring", "jvm"] }
     */
    @PostMapping("/keywords")
    public ResponseEntity<KeywordMapping> saveKeywords(@RequestBody KeywordMapping mapping) {
        return ResponseEntity.ok(keywordService.saveKeywordMapping(mapping));
    }

    /**
     * GET /api/keywords/{category}
     * Get keyword mapping for a specific category.
     */
    @GetMapping("/keywords/{category}")
    public ResponseEntity<KeywordMapping> getByCategory(@PathVariable String category) {
        return keywordService.getByCategory(category)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * DELETE /api/keywords/{category}
     * Delete a keyword mapping by category name.
     */
    @DeleteMapping("/keywords/{category}")
    public ResponseEntity<String> deleteByCategory(@PathVariable String category) {
        keywordService.deleteByCategory(category);
        return ResponseEntity.ok("Deleted category: " + category);
    }
}
