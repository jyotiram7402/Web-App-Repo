package com.smartscreenshot.service;

import com.smartscreenshot.model.KeywordMapping;
import com.smartscreenshot.model.Screenshot;
import com.smartscreenshot.repository.ScreenshotRepository;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Service that classifies screenshot text into categories.
 *
 * Classification priority:
 * 1. User-defined keywords (stored in MongoDB)
 * 2. Default keywords (also in MongoDB, initialized on startup)
 * 3. Fallback: "General" category
 */
@Service
public class ClassificationService {

    private final KeywordService keywordService;
    private final ScreenshotRepository screenshotRepository;

    public ClassificationService(KeywordService keywordService,
                                  ScreenshotRepository screenshotRepository) {
        this.keywordService = keywordService;
        this.screenshotRepository = screenshotRepository;
    }

    /**
     * Classify the given text into a category.
     * Checks all keyword mappings and returns the best match.
     * If no keywords match, returns "General".
     */
    public String classify(String text) {
        // Convert text to lowercase for case-insensitive matching
        String lowerText = text.toLowerCase();

        // Get all keyword mappings (both user-defined and defaults)
        List<KeywordMapping> allMappings = keywordService.getAllKeywords();

        // Track the best match (category with most keyword hits)
        String bestCategory = "General";
        int bestMatchCount = 0;

        // Check each category's keywords against the text
        for (KeywordMapping mapping : allMappings) {
            int matchCount = 0;
            for (String keyword : mapping.getKeywords()) {
                if (lowerText.contains(keyword.toLowerCase())) {
                    matchCount++;
                }
            }
            // Update best match if this category has more hits
            if (matchCount > bestMatchCount) {
                bestMatchCount = matchCount;
                bestCategory = mapping.getCategory();
            }
        }

        return bestCategory;
    }

    /**
     * Classify text and save the result as a Screenshot record.
     */
    public String classifyAndSave(String text, String fileName) {
        String category = classify(text);

        // Save to database
        Screenshot screenshot = new Screenshot(
            fileName != null ? fileName : "unknown",
            text,
            category
        );
        screenshotRepository.save(screenshot);

        return category;
    }

    // Search screenshots by text content
    public List<Screenshot> searchScreenshots(String query) {
        return screenshotRepository.findByExtractedTextContainingIgnoreCase(query);
    }

    // Get all screenshots
    public List<Screenshot> getAllScreenshots() {
        return screenshotRepository.findAll();
    }

    // Get screenshots by category
    public List<Screenshot> getScreenshotsByCategory(String category) {
        return screenshotRepository.findByCategory(category);
    }
}
