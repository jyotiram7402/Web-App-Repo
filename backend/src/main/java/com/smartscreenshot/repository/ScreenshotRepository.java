package com.smartscreenshot.repository;

import com.smartscreenshot.model.Screenshot;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * MongoDB repository for Screenshot documents.
 * Spring Data auto-implements these query methods.
 */
@Repository
public interface ScreenshotRepository extends MongoRepository<Screenshot, String> {

    // Find all screenshots in a specific category
    List<Screenshot> findByCategory(String category);

    // Search screenshots by text content (case-insensitive partial match)
    List<Screenshot> findByExtractedTextContainingIgnoreCase(String searchText);

    // Find screenshots by file name
    Screenshot findByFileName(String fileName);
}
