package com.smartscreenshot.controller;

import com.smartscreenshot.model.ClassifyRequest;
import com.smartscreenshot.model.ClassifyResponse;
import com.smartscreenshot.model.Screenshot;
import com.smartscreenshot.service.ClassificationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * REST Controller for screenshot classification.
 * Provides endpoints to classify text and retrieve screenshots.
 */
@RestController
@RequestMapping("/api")
public class ClassifyController {

    private final ClassificationService classificationService;

    public ClassifyController(ClassificationService classificationService) {
        this.classificationService = classificationService;
    }

    /**
     * POST /api/classify
     * Classify the extracted OCR text and return the category.
     * Also saves the screenshot record to MongoDB.
     */
    @PostMapping("/classify")
    public ResponseEntity<ClassifyResponse> classify(@Valid @RequestBody ClassifyRequest request) {
        String category = classificationService.classifyAndSave(
            request.getText(),
            request.getFileName()
        );
        return ResponseEntity.ok(new ClassifyResponse(category));
    }

    /**
     * GET /api/screenshots
     * Get all processed screenshots.
     */
    @GetMapping("/screenshots")
    public ResponseEntity<List<Screenshot>> getAllScreenshots() {
        return ResponseEntity.ok(classificationService.getAllScreenshots());
    }

    /**
     * GET /api/screenshots/category/{category}
     * Get screenshots filtered by category.
     */
    @GetMapping("/screenshots/category/{category}")
    public ResponseEntity<List<Screenshot>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(classificationService.getScreenshotsByCategory(category));
    }

    /**
     * GET /api/screenshots/search?q=query
     * Search screenshots by text content.
     */
    @GetMapping("/screenshots/search")
    public ResponseEntity<List<Screenshot>> searchScreenshots(@RequestParam("q") String query) {
        return ResponseEntity.ok(classificationService.searchScreenshots(query));
    }

    /**
     * GET /api/health
     * Health check endpoint to verify the server is running.
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Smart Screenshot Organizer Backend is running!");
    }
}
