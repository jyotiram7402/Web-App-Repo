package com.smartscreenshot.service;

import com.smartscreenshot.model.KeywordMapping;
import com.smartscreenshot.repository.KeywordRepository;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;
import java.util.*;

/**
 * Service for managing keyword mappings.
 * Handles CRUD operations and initializes default keywords on startup.
 */
@Service
public class KeywordService {

    private final KeywordRepository keywordRepository;

    public KeywordService(KeywordRepository keywordRepository) {
        this.keywordRepository = keywordRepository;
    }

    /**
     * Initialize default keyword mappings if the database is empty.
     * Runs automatically when the application starts.
     */
    @PostConstruct
    public void initDefaults() {
        if (keywordRepository.count() == 0) {
            List<KeywordMapping> defaults = List.of(
                new KeywordMapping("Java", List.of(
                    "java", "spring", "jvm", "hibernate", "maven", "gradle",
                    "servlet", "jsp", "jdk", "multithreading", "springboot",
                    "spring boot", "jdbc", "jpa", "tomcat", "bean"
                )),
                new KeywordMapping("Python", List.of(
                    "python", "django", "flask", "pandas", "numpy", "pip",
                    "pytorch", "tensorflow", "jupyter", "matplotlib", "fastapi",
                    "pycharm", "virtualenv", "conda"
                )),
                new KeywordMapping("Jobs", List.of(
                    "hiring", "apply", "resume", "interview", "salary",
                    "job", "career", "recruiter", "linkedin", "offer",
                    "position", "vacancy", "experience required", "remote work",
                    "full time", "part time", "internship"
                )),
                new KeywordMapping("Gym", List.of(
                    "workout", "fitness", "exercise", "gym", "protein",
                    "muscle", "cardio", "weight", "bench press", "squat",
                    "deadlift", "nutrition", "calories", "reps", "sets",
                    "bodybuilding", "training"
                )),
                new KeywordMapping("JavaScript", List.of(
                    "javascript", "react", "nodejs", "node.js", "angular",
                    "vue", "typescript", "npm", "webpack", "express",
                    "nextjs", "next.js", "dom", "es6"
                )),
                new KeywordMapping("DevOps", List.of(
                    "docker", "kubernetes", "k8s", "jenkins", "ci/cd",
                    "aws", "azure", "terraform", "ansible", "nginx",
                    "deployment", "pipeline", "container"
                ))
            );
            keywordRepository.saveAll(defaults);
        }
    }

    // Get all keyword mappings
    public List<KeywordMapping> getAllKeywords() {
        return keywordRepository.findAll();
    }

    // Save or update a keyword mapping
    public KeywordMapping saveKeywordMapping(KeywordMapping mapping) {
        // If category already exists, update it
        Optional<KeywordMapping> existing = keywordRepository.findByCategory(mapping.getCategory());
        if (existing.isPresent()) {
            KeywordMapping existingMapping = existing.get();
            existingMapping.setKeywords(mapping.getKeywords());
            return keywordRepository.save(existingMapping);
        }
        return keywordRepository.save(mapping);
    }

    // Delete a keyword mapping by category
    public void deleteByCategory(String category) {
        keywordRepository.deleteByCategory(category);
    }

    // Get keyword mapping by category
    public Optional<KeywordMapping> getByCategory(String category) {
        return keywordRepository.findByCategory(category);
    }
}
