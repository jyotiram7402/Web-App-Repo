# Smart Screenshot Organizer - Complete Setup & Deployment Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Backend Setup](#backend-setup)
4. [Android Setup](#android-setup)
5. [Testing the APIs](#testing-the-apis)
6. [Backend Deployment (Free)](#backend-deployment-free)
7. [Android APK Generation](#android-apk-generation)
8. [Play Store Deployment](#play-store-deployment)
9. [Troubleshooting](#troubleshooting)

---

## Project Overview

**Smart Screenshot Organizer** automatically:
1. Detects new screenshots on your Android device
2. Extracts text using Google ML Kit OCR (on-device, free)
3. Classifies the text into categories (Java, Python, Jobs, Gym, etc.)
4. Moves screenshots into organized folders

**Tech Stack:**
- Android: Kotlin + ML Kit + Retrofit
- Backend: Java Spring Boot + MongoDB
- All tools are FREE and open-source

---

## Project Structure

```
SmartScreenshotOrganizer/
├── backend/                              # Spring Boot Backend
│   ├── pom.xml                           # Maven dependencies
│   └── src/main/
│       ├── java/com/smartscreenshot/
│       │   ├── SmartScreenshotApplication.java
│       │   ├── config/
│       │   │   └── CorsConfig.java       # CORS settings
│       │   ├── controller/
│       │   │   ├── ClassifyController.java
│       │   │   └── KeywordController.java
│       │   ├── model/
│       │   │   ├── Screenshot.java
│       │   │   ├── KeywordMapping.java
│       │   │   ├── ClassifyRequest.java
│       │   │   └── ClassifyResponse.java
│       │   ├── repository/
│       │   │   ├── ScreenshotRepository.java
│       │   │   └── KeywordRepository.java
│       │   └── service/
│       │       ├── ClassificationService.java
│       │       └── KeywordService.java
│       └── resources/
│           └── application.properties
│
└── android/                              # Android App
    ├── build.gradle.kts                  # Project-level Gradle
    ├── settings.gradle.kts
    ├── gradle.properties
    └── app/
        ├── build.gradle.kts              # App-level Gradle
        └── src/main/
            ├── AndroidManifest.xml
            ├── java/com/smartscreenshot/app/
            │   ├── MainActivity.kt
            │   ├── model/                # Data classes
            │   ├── network/              # Retrofit API client
            │   ├── ocr/                  # ML Kit OCR
            │   ├── file/                 # File management
            │   ├── keyword/              # Keyword management
            │   ├── service/              # Background service
            │   └── ui/                   # Activities & adapters
            └── res/
                ├── layout/               # XML layouts
                └── values/               # Colors, strings, themes
```

---

## Backend Setup

### Prerequisites
- **Java 17** or higher: Download from https://adoptium.net/
- **Maven 3.8+**: Download from https://maven.apache.org/download.cgi
- **MongoDB**: Choose one option below

### Option A: Local MongoDB

1. **Download MongoDB Community Server**: https://www.mongodb.com/try/download/community
2. **Install and start MongoDB** (default port 27017)
3. The `application.properties` is already configured for local MongoDB:
   ```
   spring.data.mongodb.uri=mongodb://localhost:27017/smartscreenshot
   ```

### Option B: MongoDB Atlas (Free Cloud Tier)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"** and create an account
3. Create a **FREE shared cluster** (M0 Sandbox - always free)
4. **Set up Database Access:**
   - Go to Database Access > Add New Database User
   - Create a username and password (save these!)
5. **Set up Network Access:**
   - Go to Network Access > Add IP Address
   - Click "Allow Access from Anywhere" (for development)
6. **Get Connection String:**
   - Go to Database > Connect > Connect your application
   - Copy the connection string
7. **Update `application.properties`:**
   ```properties
   # Comment out the local URI
   # spring.data.mongodb.uri=mongodb://localhost:27017/smartscreenshot

   # Uncomment and fill in your Atlas URI
   spring.data.mongodb.uri=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/smartscreenshot?retryWrites=true&w=majority
   ```

### Running the Backend

1. Open a terminal in the `backend/` folder
2. Run:
   ```bash
   # Using Maven wrapper (if available)
   ./mvnw spring-boot:run

   # Or using Maven directly
   mvn spring-boot:run
   ```
3. The server starts at **http://localhost:8080**
4. Verify: Open **http://localhost:8080/api/health** in your browser
   - You should see: `Smart Screenshot Organizer Backend is running!`

---

## Android Setup

### Prerequisites
- **Android Studio** (latest version): https://developer.android.com/studio
- Android device with **Android 8.0 (API 26)** or higher
- USB cable for testing on real device

### Steps

1. **Open in Android Studio:**
   - File > Open > Select the `android/` folder
   - Wait for Gradle sync to complete (may take a few minutes first time)

2. **Update the Backend URL:**
   - Open `app/src/main/java/com/smartscreenshot/app/network/ApiClient.kt`
   - Change `BASE_URL` to your backend address:
     ```kotlin
     // For Android Emulator accessing localhost:
     private const val BASE_URL = "http://10.0.2.2:8080/"

     // For real device on same WiFi network:
     // Find your PC's IP: ipconfig (Windows) or ifconfig (Mac/Linux)
     // private const val BASE_URL = "http://192.168.1.XXX:8080/"

     // For deployed backend (Render, Railway, etc.):
     // private const val BASE_URL = "https://your-app.onrender.com/"
     ```

3. **Run on Real Device:**
   - Enable **Developer Options** on your phone:
     - Settings > About Phone > Tap "Build Number" 7 times
   - Enable **USB Debugging**:
     - Settings > Developer Options > USB Debugging
   - Connect phone via USB
   - Select your device in Android Studio
   - Click the **Run** button (green play icon)

4. **Run on Emulator:**
   - Tools > Device Manager > Create Device
   - Choose a device (e.g., Pixel 6)
   - Download a system image (API 34 recommended)
   - Run the app on the emulator

5. **Grant Permissions:**
   - The app will ask for:
     - Notification permission (Android 13+)
     - Storage/Media access
     - All Files access (needed to move screenshots)
   - **Grant all permissions** for the app to work correctly

---

## Testing the APIs

### Using curl (Terminal/Command Prompt)

```bash
# Health Check
curl http://localhost:8080/api/health

# Classify text
curl -X POST http://localhost:8080/api/classify \
  -H "Content-Type: application/json" \
  -d '{"text": "Learning Spring Boot and JVM internals", "fileName": "screenshot1.png"}'
# Expected: {"category": "Java"}

# Classify another text
curl -X POST http://localhost:8080/api/classify \
  -H "Content-Type: application/json" \
  -d '{"text": "We are hiring senior developers. Apply now on LinkedIn", "fileName": "screenshot2.png"}'
# Expected: {"category": "Jobs"}

# Get all keywords
curl http://localhost:8080/api/keywords

# Add custom keywords
curl -X POST http://localhost:8080/api/keywords \
  -H "Content-Type: application/json" \
  -d '{"category": "AI", "keywords": ["machine learning", "neural network", "gpt", "llm", "deep learning"]}'

# Get all screenshots
curl http://localhost:8080/api/screenshots

# Search screenshots
curl "http://localhost:8080/api/screenshots/search?q=spring"

# Delete a category
curl -X DELETE http://localhost:8080/api/keywords/AI
```

### Using Postman (GUI tool)

1. Download Postman: https://www.postman.com/downloads/
2. Import or create requests for each endpoint above
3. Set base URL: `http://localhost:8080`

---

## Backend Deployment (Free)

### Option 1: Render (Recommended - Easiest)

1. **Create a GitHub Repository:**
   - Push the `backend/` folder to a GitHub repo

2. **Sign up at Render:** https://render.com (free tier available)

3. **Create a New Web Service:**
   - Click "New" > "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** smart-screenshot-backend
     - **Region:** Choose nearest
     - **Branch:** main
     - **Root Directory:** backend
     - **Runtime:** Docker (or Java)
     - **Build Command:** `mvn clean package -DskipTests`
     - **Start Command:** `java -jar target/smart-screenshot-backend-1.0.0.jar`
   - **Environment Variables:**
     - `SPRING_DATA_MONGODB_URI` = your MongoDB Atlas connection string
   - Select **Free tier**
   - Click "Create Web Service"

4. **Create a Dockerfile** in the `backend/` folder (optional, for Docker deployment):
   ```dockerfile
   FROM maven:3.9-eclipse-temurin-17 AS build
   COPY . .
   RUN mvn clean package -DskipTests

   FROM eclipse-temurin:17-jre
   COPY --from=build target/smart-screenshot-backend-1.0.0.jar app.jar
   EXPOSE 8080
   ENTRYPOINT ["java", "-jar", "app.jar"]
   ```

5. **Update Android app** with the deployed URL:
   ```kotlin
   private const val BASE_URL = "https://smart-screenshot-backend.onrender.com/"
   ```

### Option 2: Railway

1. Sign up at https://railway.app (free tier: $5/month credit)
2. Click "New Project" > "Deploy from GitHub Repo"
3. Select your repository
4. Add environment variable: `SPRING_DATA_MONGODB_URI`
5. Railway auto-detects Java and deploys

### Option 3: Fly.io

1. Install flyctl: https://fly.io/docs/getting-started/installing-flyctl/
2. Run:
   ```bash
   cd backend
   fly launch
   fly secrets set SPRING_DATA_MONGODB_URI="your-mongodb-uri"
   fly deploy
   ```

---

## Android APK Generation

### Debug APK (for testing)

1. In Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**
2. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`
3. Share this APK file directly (via email, Google Drive, etc.)
4. Recipients need to **enable "Install from Unknown Sources"** on their device

### Signed Release APK (for distribution)

1. **Generate a Signing Key:**
   - Android Studio > Build > Generate Signed Bundle / APK
   - Select **APK**
   - Click "Create new..." for a new keystore
   - Fill in:
     - Key store path: choose a safe location
     - Password: create a strong password
     - Key alias: `smartscreenshot`
     - Key password: create a password
     - Validity: 25+ years
     - Certificate info: fill in your details
   - **SAVE THE KEYSTORE FILE AND PASSWORDS - you'll need them for updates!**

2. **Build the signed APK:**
   - Select the keystore you just created
   - Enter passwords
   - Select **release** build variant
   - Click "Finish"

3. APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## Play Store Deployment

### Step 1: Create a Developer Account

1. Go to https://play.google.com/console
2. Sign in with a Google account
3. Pay the **one-time $25 registration fee**
4. Complete the account details and verification

### Step 2: Prepare App Assets

You'll need:
- **App Icon:** 512x512 PNG (no alpha/transparency)
- **Feature Graphic:** 1024x500 PNG
- **Screenshots:** At least 2 phone screenshots (minimum 320px, max 3840px)
- **Short Description:** Max 80 characters
  - Example: "Auto-classify and organize your screenshots using OCR"
- **Full Description:** Max 4000 characters
  - Describe features, how it works, categories supported

### Step 3: Build a Signed AAB (Android App Bundle)

1. Android Studio > Build > Generate Signed Bundle / APK
2. Select **Android App Bundle** (not APK)
3. Use your signing keystore
4. Select **release** build variant
5. Output: `android/app/build/outputs/bundle/release/app-release.aab`

### Step 4: Upload to Play Store

1. In Play Console: **Create App**
2. Fill in:
   - App name: Smart Screenshot Organizer
   - Default language: English
   - App or Game: App
   - Free or Paid: Free
3. Go to **Production > Create new release**
4. Upload the `.aab` file
5. Fill in release notes
6. **Complete all sections** in the dashboard:
   - App content (privacy policy, ads declaration, etc.)
   - Store listing (screenshots, descriptions)
   - Content rating questionnaire
7. Click **Review and roll out**
8. Wait for Google's review (usually 1-7 days)

### Privacy Policy

You'll need a privacy policy URL. Create a simple one using:
- https://app-privacy-policy-generator.firebaseapp.com/
- Or host a simple page on GitHub Pages

---

## Troubleshooting

### Backend Issues

| Problem | Solution |
|---------|----------|
| MongoDB connection error | Check if MongoDB is running. Verify URI in application.properties |
| Port 8080 already in use | Change port in application.properties: `server.port=8081` |
| Maven not found | Install Maven or use the wrapper: `./mvnw` |
| Java version error | Ensure Java 17+ is installed: `java -version` |

### Android Issues

| Problem | Solution |
|---------|----------|
| Gradle sync failed | File > Invalidate Caches > Restart |
| ML Kit not downloading | Ensure internet connection. Add `apply plugin: 'com.google.gms.google-services'` if needed |
| Permission denied | Manually grant all permissions in Settings > Apps > Smart Screenshot Organizer |
| Backend unreachable | Check BASE_URL. For real device, use PC's local IP (not localhost) |
| Screenshots not detected | Ensure the service is running (check notification bar) |
| Files not moving | Grant "All Files Access" permission in app settings |
| API returns "General" for everything | Check if keywords are loaded: GET /api/keywords |

### Common URL Configurations

```
Emulator to localhost:    http://10.0.2.2:8080/
Real device (same WiFi):  http://192.168.x.x:8080/
Render deployment:         https://your-app.onrender.com/
Railway deployment:        https://your-app.up.railway.app/
```

---

## How It Works (End-to-End Flow)

```
1. User takes a screenshot
        │
2. ScreenshotListenerService detects new image (MediaStore observer)
        │
3. OCRProcessor extracts text (Google ML Kit, on-device)
        │
4. Text sent to backend POST /api/classify
   (or classified locally if offline)
        │
5. Backend matches keywords → returns category
        │
6. FileManager moves screenshot to /Pictures/SmartScreenshots/{Category}/
        │
7. User sees notification: "Moved to Java: screenshot_123.png"
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| POST | /api/classify | Classify text → returns category |
| GET | /api/keywords | Get all keyword mappings |
| POST | /api/keywords | Save/update keyword mapping |
| GET | /api/keywords/{category} | Get keywords for a category |
| DELETE | /api/keywords/{category} | Delete a category |
| GET | /api/screenshots | Get all processed screenshots |
| GET | /api/screenshots/category/{cat} | Filter by category |
| GET | /api/screenshots/search?q=text | Search by text content |
