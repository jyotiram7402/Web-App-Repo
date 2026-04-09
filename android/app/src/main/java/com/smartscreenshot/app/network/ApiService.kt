package com.smartscreenshot.app.network

import com.smartscreenshot.app.model.ClassifyRequest
import com.smartscreenshot.app.model.ClassifyResponse
import com.smartscreenshot.app.model.KeywordMapping
import com.smartscreenshot.app.model.Screenshot
import retrofit2.Response
import retrofit2.http.*

/**
 * Retrofit API interface for communicating with the Spring Boot backend.
 * Defines all REST endpoints used by the app.
 */
interface ApiService {

    // Classify extracted text and get the category
    @POST("api/classify")
    suspend fun classify(@Body request: ClassifyRequest): Response<ClassifyResponse>

    // Get all keyword mappings
    @GET("api/keywords")
    suspend fun getKeywords(): Response<List<KeywordMapping>>

    // Save or update a keyword mapping
    @POST("api/keywords")
    suspend fun saveKeywords(@Body mapping: KeywordMapping): Response<KeywordMapping>

    // Delete a keyword mapping by category
    @DELETE("api/keywords/{category}")
    suspend fun deleteKeywords(@Path("category") category: String): Response<String>

    // Get all screenshots
    @GET("api/screenshots")
    suspend fun getScreenshots(): Response<List<Screenshot>>

    // Search screenshots by text
    @GET("api/screenshots/search")
    suspend fun searchScreenshots(@Query("q") query: String): Response<List<Screenshot>>

    // Health check
    @GET("api/health")
    suspend fun healthCheck(): Response<String>
}
