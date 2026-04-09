package com.smartscreenshot.repository;

import com.smartscreenshot.model.KeywordMapping;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * MongoDB repository for KeywordMapping documents.
 * Manages keyword-to-category mappings used for classification.
 */
@Repository
public interface KeywordRepository extends MongoRepository<KeywordMapping, String> {

    // Find a keyword mapping by its category name
    Optional<KeywordMapping> findByCategory(String category);

    // Delete a keyword mapping by category name
    void deleteByCategory(String category);

    // Check if a category already exists
    boolean existsByCategory(String category);
}
