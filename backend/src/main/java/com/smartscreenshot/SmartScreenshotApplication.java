package com.smartscreenshot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Smart Screenshot Organizer backend.
 * This Spring Boot application provides REST APIs for:
 * - Classifying screenshot text into categories
 * - Managing custom keyword mappings
 */
@SpringBootApplication
public class SmartScreenshotApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartScreenshotApplication.class, args);
    }
}
