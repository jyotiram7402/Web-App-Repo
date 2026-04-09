package com.smartscreenshot.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * Response body for the POST /api/classify endpoint.
 * Returns the classified category for the given text.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClassifyResponse {

    // The category the text was classified into
    private String category;
}
