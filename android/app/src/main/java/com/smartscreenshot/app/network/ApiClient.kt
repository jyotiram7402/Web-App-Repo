package com.smartscreenshot.app.network

import okhttp3.OkHttpClient
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.util.concurrent.TimeUnit

/**
 * Singleton Retrofit client for API communication.
 *
 * IMPORTANT: Change BASE_URL to your backend server address.
 * - For local development with emulator: "http://10.0.2.2:8080/"
 * - For local development with real device: "http://<your-pc-ip>:8080/"
 * - For deployed backend: "https://your-app.onrender.com/"
 */
object ApiClient {

    // Change this URL to match your backend server
    // Use 10.0.2.2 for Android emulator accessing localhost
    // Use your PC's local IP for real device testing
    private const val BASE_URL = "http://10.0.2.2:8080/"

    // Logging interceptor to see network requests in Logcat
    private val loggingInterceptor = HttpLoggingInterceptor().apply {
        level = HttpLoggingInterceptor.Level.BODY
    }

    // OkHttp client with timeout and logging
    private val okHttpClient = OkHttpClient.Builder()
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .writeTimeout(30, TimeUnit.SECONDS)
        .addInterceptor(loggingInterceptor)
        .build()

    // Retrofit instance
    private val retrofit = Retrofit.Builder()
        .baseUrl(BASE_URL)
        .client(okHttpClient)
        .addConverterFactory(GsonConverterFactory.create())
        .build()

    // Create the API service
    val apiService: ApiService = retrofit.create(ApiService::class.java)

    /**
     * Create a new ApiService with a custom base URL.
     * Useful when user changes the server URL in settings.
     */
    fun createWithBaseUrl(baseUrl: String): ApiService {
        val customRetrofit = Retrofit.Builder()
            .baseUrl(baseUrl)
            .client(okHttpClient)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
        return customRetrofit.create(ApiService::class.java)
    }
}
