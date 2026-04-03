# AI Intrusion Detection System (AI-IDS)

> Full-stack AI-powered network intrusion detection — Next.js 14 · Express · FastAPI · MongoDB · Scikit-learn

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture & How Services Connect](#2-architecture--how-services-connect)
3. [Prerequisites — Install These First](#3-prerequisites--install-these-first)
4. [Local Development Setup (Step by Step)](#4-local-development-setup-step-by-step)
   - 4.1 Clone & Folder Structure
   - 4.2 MongoDB Setup (Free)
   - 4.3 Backend Setup
   - 4.4 AI Service Setup
   - 4.5 Frontend Setup
   - 4.6 NSL-KDD Dataset & Model Training
5. [Environment Variables — All Files](#5-environment-variables--all-files)
6. [Running All Three Services](#6-running-all-three-services)
7. [Verify Everything Works](#7-verify-everything-works)
8. [Free Hosting — Deploy Online](#8-free-hosting--deploy-online)
   - 8.1 Frontend → Vercel (Free)
   - 8.2 Backend → Render (Free)
   - 8.3 AI Service → Render (Free)
   - 8.4 Database → MongoDB Atlas (Free)
   - 8.5 Connect Deployed Services
9. [API Reference](#9-api-reference)
10. [Troubleshooting — Common Errors & Fixes](#10-troubleshooting--common-errors--fixes)
11. [Project Structure (All Files)](#11-project-structure-all-files)

---

## 1. Project Overview

AI-IDS is a three-service application:

| Service      | Technology                    | What it does                                      |
|--------------|-------------------------------|---------------------------------------------------|
| **Frontend** | Next.js 14 + TypeScript       | Dashboard UI — charts, alerts table, live stats   |
| **Backend**  | Node.js + Express + MongoDB   | REST API — stores alerts, logs, handles auth      |
| **AI Service** | Python + FastAPI + Scikit-learn | ML model — predicts if traffic is an intrusion |

All three must run together for full functionality. Each can also run independently with demo/fallback data.

---

## 2. Architecture & How Services Connect

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER                              │
│              http://localhost:3000  (Frontend)              │
└────────────────────┬────────────────────┬───────────────────┘
                     │                    │
          Axios HTTP calls           Axios HTTP calls
                     │                    │
          ┌──────────▼──────┐    ┌────────▼────────┐
          │    BACKEND      │    │   AI SERVICE    │
          │  :5000 (Node)   │    │  :8000 (Python) │
          └──────────┬──────┘    └─────────────────┘
                     │  Mongoose
          ┌──────────▼──────┐
          │    MONGODB      │
          │  Atlas / Local  │
          └─────────────────┘

Data Flow:
  Frontend  ──► Backend  ──► MongoDB      (store/read alerts & logs)
  Frontend  ──► AI Service               (predict if traffic is intrusion)
  Backend   ──► AI Service               (when analyzing raw network traffic)
```

### Port Summary

| Service    | Local Port | Environment Variable              |
|------------|-----------|-----------------------------------|
| Frontend   | 3000      | —                                 |
| Backend    | 5000      | `NEXT_PUBLIC_BACKEND_URL`         |
| AI Service | 8000      | `NEXT_PUBLIC_AI_SERVICE_URL`      |
| MongoDB    | 27017     | `MONGODB_URI`                     |

---

## 3. Prerequisites — Install These First

Install all of these before starting. Click each link for the official installer.

### Required Software

| Tool | Version | Download | Check if installed |
|------|---------|----------|--------------------|
| **Node.js** | 18 or higher | https://nodejs.org (choose LTS) | `node -v` |
| **Python** | 3.10 or higher | https://python.org/downloads | `python --version` |
| **Git** | Any | https://git-scm.com/downloads | `git --version` |

### Recommended (Optional)

| Tool | Why | Download |
|------|-----|----------|
| **MongoDB Compass** | Visual DB browser | https://mongodb.com/products/compass |
| **VS Code** | Best editor for this project | https://code.visualstudio.com |
| **Postman** | Test API endpoints | https://postman.com |

### Check Your Versions

Open a terminal and run these — all must pass:

```bash
node -v          # Should print v18.x.x or higher
npm -v           # Should print 9.x.x or higher
python --version # Should print 3.10.x or higher (try python3 on Mac/Linux)
pip --version    # Should print 23.x or higher (try pip3 on Mac/Linux)
git --version    # Any version
```

---

## 4. Local Development Setup (Step by Step)

### 4.1 Clone & Folder Structure

```bash
# Clone the repository (or your version)
git clone https://github.com/your-username/ai-intrusion-detection-system.git
cd ai-intrusion-detection-system

# You will see:
# ai-intrusion-detection-system/
# ├── frontend/
# ├── backend/
# ├── ai-service/
# └── README.md
```

---

### 4.2 MongoDB Setup (Free — Pick One Option)

**Option A — MongoDB Atlas (Cloud, Recommended, Free Forever)**

1. Go to https://mongodb.com/atlas and click **"Try Free"**
2. Create an account (Google login works)
3. Choose **"Free Shared"** tier (M0 — always free)
4. Pick any cloud provider (AWS/GCP/Azure) and region closest to you
5. Click **"Create Cluster"** — takes ~2 minutes
6. When done, click **"Connect"** → **"Connect your application"**
7. Copy the connection string — it looks like:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
   ```
8. Replace `username` and `password` with your Atlas credentials
9. Add `/ai_ids` at the end:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai_ids
   ```
10. In Atlas → **Network Access** → **Add IP Address** → choose **"Allow Access from Anywhere"** (for dev) → Confirm

**Option B — Local MongoDB (Install on your machine)**

Windows:
```
https://www.mongodb.com/try/download/community
Download the MSI installer → run it → choose "Complete" → Finish
MongoDB runs automatically as a Windows service
Connection string: mongodb://localhost:27017/ai_ids
```

Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
# Connection string: mongodb://localhost:27017/ai_ids
```

Linux (Ubuntu):
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
# Connection string: mongodb://localhost:27017/ai_ids
```

---

### 4.3 Backend Setup

```bash
# From the project root:
cd backend

# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env
```

Now open `backend/.env` in any text editor and fill it in:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ai_ids
JWT_SECRET=make_this_a_long_random_string_like_xK9mP2qR8vL5nW3jT7yU1oA4sD6fH0
JWT_EXPIRES_IN=7d
AI_SERVICE_URL=http://localhost:8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

> **MONGODB_URI**: Paste the Atlas string you copied in step 4.2
> **JWT_SECRET**: Type any random string, at least 32 characters. This signs your auth tokens.
> **AI_SERVICE_URL**: Leave as `http://localhost:8000` for local dev

```bash
# 3. Test the backend starts correctly
node server.js

# You should see:
# MongoDB Connected: cluster0.xxxxx.mongodb.net
# AI-IDS Backend running
#    Port:    5000
#    Health:  http://localhost:5000/health
```

If MongoDB connects successfully, demo data is seeded automatically (50 alerts, 100 logs).

Press `Ctrl+C` to stop. In real usage run: `npm run dev` (auto-restarts on file changes)

---

### 4.4 AI Service Setup

```bash
# From the project root:
cd ai-service

# 1. Create a Python virtual environment (keeps dependencies isolated)
python -m venv venv

# 2. Activate the virtual environment
# Windows:
venv\Scripts\activate
# Mac / Linux:
source venv/bin/activate

# Your terminal prompt should now show (venv) at the start

# 3. Install Python packages
pip install -r requirements.txt
# This installs: fastapi, uvicorn, scikit-learn, pandas, numpy, joblib, etc.
# Takes 2-5 minutes on first install

# 4. Create your environment file
cp .env.example .env
```

Open `ai-service/.env`:

```env
PORT=8000
MODEL_PATH=./model/ids_model.pkl
SCALER_PATH=./model/scaler.pkl
ENCODER_PATH=./model/encoder.pkl
BACKEND_URL=http://localhost:5000
DATA_PATH=./data/KDDTrain+.txt
LOG_LEVEL=INFO
```

Leave everything as-is for local development.

```bash
# 5. Start the AI service
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# You should see:
# INFO:     Started server process
# INFO:     Waiting for application startup.
# WARNING:  Model not found at ./model/ids_model.pkl — Run POST /train first.
# INFO:     Application startup complete.
# INFO:     Uvicorn running on http://0.0.0.0:8000
```

The WARNING about the model not being found is normal — we train it in step 4.6.
The service still works using the **built-in heuristic fallback** until the ML model is trained.

---

### 4.5 Frontend Setup

```bash
# From the project root:
cd frontend

# 1. Install dependencies
npm install
# Takes 1-3 minutes

# 2. Create your environment file
cp .env.example .env.local
```

Open `frontend/.env.local`:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8000
```

Leave exactly as-is for local development.

```bash
# 3. Start the frontend
npm run dev

# You should see:
# ▲ Next.js 14.x
# - Local: http://localhost:3000
# ✓ Ready in 2.1s
```

Open http://localhost:3000 in your browser. The dashboard should load with demo data.

---

### 4.6 NSL-KDD Dataset & Model Training

The AI service works immediately with heuristic rules. For the real ML model:

**Step 1 — Download the dataset**

1. Go to: https://www.unb.ca/cic/datasets/nsl.html
2. Scroll down to **"Download"**
3. Download **KDDTrain+.txt** (4.4 MB)
4. Also download **KDDTest+.txt** (optional, for evaluation)
5. Place the file(s) in the `ai-service/data/` folder:
   ```
   ai-service/
   └── data/
       ├── KDDTrain+.txt   ← place here
       └── KDDTest+.txt    ← optional
   ```

**Step 2 — Train the model**

Make sure the AI service venv is still active, then from the `ai-service/` folder:

```bash
python model/train.py --data ./data/KDDTrain+.txt
```

You should see output like:
```
============================
AI-IDS Model Training
============================
Loaded 125,973 samples
Feature matrix shape: (125973, 84)
Classes: ['DoS' 'Normal' 'Probe' 'R2L' 'U2R']
Train: 100,778 | Test: 25,195
Training Logistic Regression...
Training complete.
CV Accuracy: 0.9421 ± 0.0018
Test Accuracy:  0.9438
Test F1-Score:  0.9425
Model saved to:    ./model/ids_model.pkl
Training time:     87.3s
```

**Step 3 — Restart the AI service** so it loads the new model:

```bash
# Stop it with Ctrl+C, then:
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
# Now you should see: INFO: Model loaded successfully.
```

Or trigger training via API (no restart needed — it reloads automatically):
```bash
curl -X POST http://localhost:8000/train \
  -H "Content-Type: application/json" \
  -d '{"data_path": "./data/KDDTrain+.txt"}'
```

---

## 5. Environment Variables — All Files

### frontend/.env.local

```env
# URL of your backend API
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000

# URL of your Python AI service
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8000
```

When deployed, replace with your actual Render/Railway URLs:
```env
NEXT_PUBLIC_BACKEND_URL=https://ai-ids-backend.onrender.com
NEXT_PUBLIC_AI_SERVICE_URL=https://ai-ids-service.onrender.com
```

---

### backend/.env

```env
# Port the Express server runs on
PORT=5000

# MongoDB connection string (Atlas or local)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_ids

# Secret key for signing JWT tokens — make it long and random
JWT_SECRET=replace_with_a_very_long_random_secret_key_at_least_32_chars

# How long tokens stay valid
JWT_EXPIRES_IN=7d

# URL of the Python AI service
AI_SERVICE_URL=http://localhost:8000

# development | production
NODE_ENV=development

# Allowed frontend origins (comma-separated for multiple)
CORS_ORIGIN=http://localhost:3000
```

---

### ai-service/.env

```env
# Port FastAPI runs on
PORT=8000

# Where to save/load the trained ML model
MODEL_PATH=./model/ids_model.pkl
SCALER_PATH=./model/scaler.pkl
ENCODER_PATH=./model/encoder.pkl

# URL of the backend (used to push alerts)
BACKEND_URL=http://localhost:5000

# Path to NSL-KDD training data
DATA_PATH=./data/KDDTrain+.txt

# Logging level: DEBUG | INFO | WARNING | ERROR
LOG_LEVEL=INFO
```

---

## 6. Running All Three Services

Open **3 separate terminal windows/tabs** and run one command in each:

**Terminal 1 — Backend (Node.js)**
```bash
cd ai-intrusion-detection-system/backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 — AI Service (Python)**
```bash
cd ai-intrusion-detection-system/ai-service
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
# Runs on http://localhost:8000
```

**Terminal 3 — Frontend (Next.js)**
```bash
cd ai-intrusion-detection-system/frontend
npm run dev
# Runs on http://localhost:3000
```

All three must be running at the same time for full functionality.

---

## 7. Verify Everything Works

Open each URL in your browser to confirm all services are running:

| URL | Expected Response |
|-----|-------------------|
| http://localhost:3000 | Dashboard UI loads with charts and alert table |
| http://localhost:5000/health | `{"success":true,"status":"OK"}` |
| http://localhost:8000/health | `{"status":"healthy","model_loaded":true}` |
| http://localhost:8000/docs | FastAPI interactive API documentation page |
| http://localhost:5000/api/alerts | JSON list of alerts (empty array `[]` if DB empty) |
| http://localhost:5000/api/network/stats | JSON with traffic statistics |

**Test the prediction endpoint:**
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "duration": 0,
    "protocol_type": "tcp",
    "service": "http",
    "flag": "SF",
    "src_bytes": 215,
    "dst_bytes": 45076,
    "land": 0,
    "wrong_fragment": 0,
    "urgent": 0,
    "hot": 0,
    "num_failed_logins": 0,
    "logged_in": 1,
    "num_compromised": 0,
    "root_shell": 0,
    "su_attempted": 0,
    "num_root": 0,
    "num_file_creations": 0,
    "num_shells": 0,
    "num_access_files": 0,
    "num_outbound_cmds": 0,
    "is_host_login": 0,
    "is_guest_login": 0,
    "count": 2,
    "srv_count": 2,
    "serror_rate": 0.0,
    "srv_serror_rate": 0.0,
    "rerror_rate": 0.0,
    "srv_rerror_rate": 0.0,
    "same_srv_rate": 1.0,
    "diff_srv_rate": 0.0,
    "srv_diff_host_rate": 0.0,
    "dst_host_count": 9,
    "dst_host_srv_count": 9,
    "dst_host_same_srv_rate": 1.0,
    "dst_host_diff_srv_rate": 0.0,
    "dst_host_same_src_port_rate": 0.11,
    "dst_host_srv_diff_host_rate": 0.0,
    "dst_host_serror_rate": 0.0,
    "dst_host_srv_serror_rate": 0.0,
    "dst_host_rerror_rate": 0.0,
    "dst_host_srv_rerror_rate": 0.0
  }'
```

Expected response:
```json
{
  "prediction": "Normal",
  "confidence": 0.9823,
  "attack_type": "Normal",
  "is_intrusion": false,
  "probabilities": { "DoS": 0.003, "Normal": 0.982, "Probe": 0.01, "R2L": 0.003, "U2R": 0.002 },
  "timestamp": "2026-04-03T10:00:00Z",
  "model_version": "1.0.0"
}
```

---

## 8. Free Hosting — Deploy Online

Deploy all services for **$0/month** using these free tiers:

| Service      | Platform         | Free Tier Limits                        |
|--------------|------------------|-----------------------------------------|
| Frontend     | **Vercel**       | Unlimited deploys, 100GB bandwidth/mo   |
| Backend      | **Render**       | 750 hrs/mo, sleeps after 15min inactivity|
| AI Service   | **Render**       | 750 hrs/mo (needs paid for always-on)   |
| Database     | **MongoDB Atlas**| 512 MB storage, shared cluster          |

> **Important about Render free tier**: Services sleep after 15 minutes of inactivity and take ~30 seconds to wake up on first request. This is normal on the free plan. Upgrade to paid ($7/mo) for always-on.

---

### 8.1 Frontend → Vercel (Free)

**Step 1 — Push your code to GitHub**
```bash
# In the project root:
git init
git add .
git commit -m "Initial commit"
# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/ai-ids.git
git push -u origin main
```

**Step 2 — Deploy to Vercel**
1. Go to https://vercel.com and sign up with GitHub
2. Click **"New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — do not change any settings
5. Before clicking Deploy, click **"Environment Variables"** and add:
   ```
   NEXT_PUBLIC_BACKEND_URL  =  https://YOUR-BACKEND.onrender.com
   NEXT_PUBLIC_AI_SERVICE_URL  =  https://YOUR-AI-SERVICE.onrender.com
   ```
   (You will get these URLs after deploying backend and AI service in steps 8.2 and 8.3 below)
6. Change the **Root Directory** to `frontend`
7. Click **"Deploy"**

Your frontend URL will be: `https://your-project-name.vercel.app`

**Redeploy after adding env vars:**
- Vercel Dashboard → your project → Settings → Environment Variables → Add → Redeploy

---

### 8.2 Backend → Render (Free)

1. Go to https://render.com and sign up with GitHub
2. Click **"New"** → **"Web Service"**
3. Connect your GitHub repository
4. Fill in the settings:
   ```
   Name:         ai-ids-backend
   Root Directory: backend
   Environment:  Node
   Build Command: npm install
   Start Command: node server.js
   Instance Type: Free
   ```
5. Click **"Advanced"** → **"Add Environment Variables"** and add ALL of these:
   ```
   PORT                = 5000
   MONGODB_URI         = mongodb+srv://user:pass@cluster.mongodb.net/ai_ids
   JWT_SECRET          = your_very_long_random_secret_key_here
   JWT_EXPIRES_IN      = 7d
   AI_SERVICE_URL      = https://YOUR-AI-SERVICE.onrender.com
   NODE_ENV            = production
   CORS_ORIGIN         = https://your-project.vercel.app
   ```
6. Click **"Create Web Service"**
7. Wait 2-5 minutes for the first deploy
8. Your backend URL: `https://ai-ids-backend.onrender.com`

**Test it:**
```
https://ai-ids-backend.onrender.com/health
```
Should return: `{"success":true,"status":"OK"}`

---

### 8.3 AI Service → Render (Free)

1. On Render, click **"New"** → **"Web Service"**
2. Connect the same GitHub repository
3. Fill in settings:
   ```
   Name:            ai-ids-service
   Root Directory:  ai-service
   Environment:     Python 3
   Build Command:   pip install -r requirements.txt
   Start Command:   uvicorn main:app --host 0.0.0.0 --port $PORT
   Instance Type:   Free
   ```
4. Add Environment Variables:
   ```
   PORT          = 8000
   MODEL_PATH    = ./model/ids_model.pkl
   BACKEND_URL   = https://ai-ids-backend.onrender.com
   LOG_LEVEL     = INFO
   ```
5. Click **"Create Web Service"**
6. Your AI service URL: `https://ai-ids-service.onrender.com`

**Test it:**
```
https://ai-ids-service.onrender.com/health
https://ai-ids-service.onrender.com/docs
```

> **Note**: The ML model `.pkl` file is not committed to Git (it's in `.gitignore`).
> On Render, the AI service will run in **heuristic fallback mode** which still works correctly.
> To use the real ML model on Render: upgrade to a paid instance and add a persistent disk,
> then run training via the `/train` endpoint after uploading the dataset.

---

### 8.4 Database → MongoDB Atlas (Free)

Already covered in section 4.2. Atlas is cloud-hosted — nothing extra to do for deployment. Just make sure:

1. In Atlas → **Network Access** → the entry `0.0.0.0/0` exists (allows Render to connect)
2. Your `MONGODB_URI` in the Render backend env vars is correctly set

---

### 8.5 Connect Deployed Services — Final Checklist

After all three are deployed, update these variables so everything talks to each other:

**On Vercel (Frontend env vars):**
```
NEXT_PUBLIC_BACKEND_URL     = https://ai-ids-backend.onrender.com
NEXT_PUBLIC_AI_SERVICE_URL  = https://ai-ids-service.onrender.com
```

**On Render (Backend env vars):**
```
AI_SERVICE_URL  = https://ai-ids-service.onrender.com
CORS_ORIGIN     = https://your-project.vercel.app
```

**On Render (AI Service env vars):**
```
BACKEND_URL  = https://ai-ids-backend.onrender.com
```

**On MongoDB Atlas:**
```
Network Access → Allow from anywhere: 0.0.0.0/0
```

Trigger redeployments on Vercel and Render after updating env vars.

**Final verification URLs (replace with your actual domains):**
```
https://your-project.vercel.app                              ← Frontend
https://ai-ids-backend.onrender.com/health                   ← Backend health
https://ai-ids-service.onrender.com/health                   ← AI Service health
https://ai-ids-service.onrender.com/docs                     ← AI API docs
```

---

## 9. API Reference

### Backend API — Port 5000

#### Auth Endpoints (No auth required)
```
POST  /api/auth/register    Register a new user
POST  /api/auth/login       Login, returns JWT token
GET   /api/auth/me          Get current user (requires token)
```

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'
# Returns: {"success":true,"data":{"token":"eyJ...","user":{...}}}
# Save the token for authenticated requests
```

#### Alert Endpoints
```
GET    /api/alerts                   List all alerts (with pagination & filters)
GET    /api/alerts/:id               Get single alert
POST   /api/alerts                   Create alert           [requires JWT]
PUT    /api/alerts/:id               Update alert           [requires JWT]
DELETE /api/alerts/:id               Delete alert           [requires JWT]
POST   /api/alerts/:id/resolve       Resolve alert          [requires JWT]
GET    /api/alerts/stats/summary     Alert statistics
```

**Get alerts with filters:**
```bash
# All alerts:
curl http://localhost:5000/api/alerts

# Filter by severity:
curl "http://localhost:5000/api/alerts?severity=CRITICAL&page=1&limit=10"

# Filter by status:
curl "http://localhost:5000/api/alerts?status=OPEN"

# Sort options:
curl "http://localhost:5000/api/alerts?sortBy=timestamp&sortOrder=desc"
```

**Create alert (requires auth token):**
```bash
curl -X POST http://localhost:5000/api/alerts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Port Scan Detected",
    "description": "Suspicious port scanning activity",
    "severity": "HIGH",
    "attackType": "Probe",
    "sourceIP": "192.168.1.100",
    "destinationIP": "10.0.0.1",
    "port": 80,
    "protocol": "TCP",
    "confidence": 0.92
  }'
```

#### Network Endpoints
```
GET   /api/network/stats     Network traffic statistics
GET   /api/network/logs      Raw network logs           [requires JWT]
POST  /api/network/analyze   Analyze traffic with AI    [requires JWT]
```

---

### AI Service API — Port 8000

#### Prediction
```
POST  /predict            Predict single traffic record
POST  /predict/batch      Predict up to 1000 records at once
```

#### Model
```
GET   /model/metrics      Model performance stats (accuracy, F1, etc.)
POST  /train              Trigger background model training
```

#### Health
```
GET   /health             Service health + model status
GET   /health/ready       Readiness probe (200 = ready, 503 = not ready)
GET   /health/live        Liveness probe (always 200 if process running)
GET   /docs               Interactive Swagger UI
GET   /redoc              ReDoc API documentation
```

---

## 10. Troubleshooting — Common Errors & Fixes

### Frontend Issues

**Error: `Cannot read properties of undefined`**
```
Cause:  Backend is not running or .env.local is missing
Fix:    Make sure backend is running on port 5000
        Check that frontend/.env.local exists with correct URLs
```

**Error: `Module not found: recharts` or similar**
```
Cause:  npm install was not run
Fix:    cd frontend && npm install
```

**Page shows "Backend Offline — showing demo data"**
```
Cause:  Frontend cannot reach backend (expected if backend is stopped)
Fix:    Start the backend: cd backend && npm run dev
        The dashboard still works with demo data without backend
```

**`next: command not found`**
```
Cause:  Node modules not installed
Fix:    cd frontend && npm install
```

---

### Backend Issues

**Error: `MongoServerError: Authentication failed`**
```
Cause:  Wrong MongoDB username or password in MONGODB_URI
Fix:    Go to Atlas → Database Access → check/reset the user password
        Make sure the password has no special characters, or URL-encode them
        Example: password "p@ss" becomes "p%40ss" in the URI
```

**Error: `MongooseServerSelectionError: Could not connect`**
```
Cause:  Network Access not configured in Atlas, or wrong cluster URL
Fix:    Atlas → Network Access → Add 0.0.0.0/0
        Double-check the cluster URL in your .env file
```

**Error: `Error: JWT_SECRET is not defined`**
```
Cause:  .env file is missing or JWT_SECRET is empty
Fix:    Make sure backend/.env exists and JWT_SECRET has a value
```

**Port 5000 already in use:**
```bash
# Windows — find and kill the process:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**`Cannot find module './config/database'`**
```
Cause:  You are running server.js from the wrong directory
Fix:    Make sure you are inside the backend/ folder: cd backend && node server.js
```

---

### AI Service Issues

**Error: `ModuleNotFoundError: No module named 'fastapi'`**
```
Cause:  Virtual environment not activated or pip install not run
Fix:
  cd ai-service
  python -m venv venv
  venv\Scripts\activate      (Windows)
  source venv/bin/activate   (Mac/Linux)
  pip install -r requirements.txt
```

**Error: `address already in use :::8000`**
```bash
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:8000 | xargs kill -9
```

**WARNING: Model not found — runs in heuristic mode**
```
This is NOT an error — it means the ML model hasn't been trained yet.
The service still works using rule-based detection.
To train: python model/train.py --data ./data/KDDTrain+.txt
```

**Error during training: `FileNotFoundError: KDDTrain+.txt`**
```
Cause:  Dataset file not downloaded or in wrong location
Fix:    Download from https://www.unb.ca/cic/datasets/nsl.html
        Place KDDTrain+.txt in: ai-service/data/KDDTrain+.txt
```

**`pip` not recognized (Windows)**
```bash
# Try these alternatives:
python -m pip install -r requirements.txt
py -m pip install -r requirements.txt
```

**`python` not recognized (Windows)**
```
Fix: During Python install, check "Add Python to PATH"
     Or use: py -m uvicorn main:app --port 8000
```

**Slow training (> 10 minutes)**
```
Cause:  Full NSL-KDD dataset is 125k rows. Normal on slow machines.
Fix:    Use the 20% subset for development:
        python model/train.py --data ./data/KDDTrain+_20Percent.txt
```

---

### CORS Errors in Browser

**Error: `Access to fetch blocked by CORS policy`**
```
Cause:  Backend CORS_ORIGIN does not include your frontend URL
Fix (local):
  In backend/.env: CORS_ORIGIN=http://localhost:3000

Fix (production):
  In backend env vars on Render: CORS_ORIGIN=https://your-app.vercel.app
  Then redeploy the backend
```

---

### Render Deployment Issues

**Service not starting / Build failed**
```
Fix:    Check the Render deploy logs (Render Dashboard → your service → Logs)
        Common issue: wrong Root Directory
        Backend → Root Directory: backend
        AI Service → Root Directory: ai-service
```

**`uvicorn: command not found` on Render**
```
Fix:    Start command should be: uvicorn main:app --host 0.0.0.0 --port $PORT
        Make sure requirements.txt includes uvicorn[standard]
```

**Site loads but shows no data (Render)**
```
Cause:  Env vars not set, or services sleeping (free tier)
Fix:    Wait 30 seconds on first load (free tier wake-up time)
        Check all env vars are set in Render Dashboard → Environment
```

**Vercel build fails: `Cannot find module`**
```
Fix:    Make sure Root Directory is set to frontend in Vercel project settings
        Project Settings → General → Root Directory → frontend
```

---

## 11. Project Structure (All Files)

```
ai-intrusion-detection-system/
│
├── README.md                          ← This file
│
├── frontend/                          ← Next.js 14 App
│   ├── package.json                   ← Dependencies (next, react, recharts, axios...)
│   ├── next.config.js                 ← Next.js config
│   ├── tsconfig.json                  ← TypeScript config
│   ├── tailwind.config.js             ← Tailwind + custom animations
│   ├── postcss.config.js              ← PostCSS for Tailwind
│   ├── .env.example                   ← Copy to .env.local and fill in
│   ├── .gitignore
│   ├── app/
│   │   ├── layout.tsx                 ← Root layout (Navbar + footer)
│   │   ├── page.tsx                   ← Homepage / Overview dashboard
│   │   ├── globals.css                ← Global styles + animations
│   │   ├── dashboard/
│   │   │   └── page.tsx               ← Deep analytics page
│   │   └── alerts/
│   │       └── page.tsx               ← Alert management page
│   ├── components/
│   │   ├── Navbar.tsx                 ← Responsive nav + mobile drawer
│   │   ├── Dashboard.tsx              ← Main dashboard layout
│   │   ├── AlertTable.tsx             ← Cards on mobile, table on desktop
│   │   ├── NetworkChart.tsx           ← Traffic area chart (Recharts)
│   │   ├── StatsCard.tsx              ← Animated stat cards
│   │   └── ThreatMap.tsx              ← SVG threat map + attacker list
│   └── lib/
│       ├── api.ts                     ← Axios clients for backend + AI service
│       └── types.ts                   ← TypeScript interfaces for all data
│
├── backend/                           ← Node.js + Express API
│   ├── package.json                   ← Dependencies (express, mongoose, jwt...)
│   ├── server.js                      ← Entry point (CORS, rate-limit, routes)
│   ├── .env.example                   ← Copy to .env and fill in
│   ├── .gitignore
│   ├── config/
│   │   └── database.js                ← MongoDB connection + demo data seeding
│   ├── models/
│   │   ├── Alert.js                   ← Alert schema (severity, IP, attackType...)
│   │   ├── NetworkLog.js              ← Network log schema with TTL index
│   │   └── User.js                    ← User schema (bcrypt passwords, JWT)
│   ├── controllers/
│   │   ├── alertController.js         ← CRUD + stats for alerts
│   │   ├── networkController.js       ← Traffic stats + AI integration
│   │   └── authController.js          ← Register, login, getMe
│   ├── routes/
│   │   ├── alerts.js                  ← /api/alerts routes
│   │   ├── network.js                 ← /api/network routes
│   │   └── auth.js                    ← /api/auth routes
│   └── middleware/
│       ├── auth.js                    ← JWT verification + role-based access
│       └── errorHandler.js            ← Global error handler
│
└── ai-service/                        ← Python FastAPI ML Service
    ├── requirements.txt               ← Python packages (fastapi, sklearn, pandas...)
    ├── main.py                        ← FastAPI app entry point
    ├── .env.example                   ← Copy to .env and fill in
    ├── .gitignore
    ├── model/
    │   ├── train.py                   ← Train LogisticRegression on NSL-KDD
    │   ├── predict.py                 ← Load model + predict (with fallback)
    │   ├── preprocess.py              ← NSL-KDD feature engineering + encoding
    │   └── evaluate.py                ← Accuracy, F1, confusion matrix
    ├── routers/
    │   ├── predict.py                 ← /predict, /predict/batch, /model/metrics, /train
    │   └── health.py                  ← /health, /health/ready, /health/live
    ├── schemas/
    │   └── network.py                 ← Pydantic models (41 NSL-KDD features)
    ├── utils/
    │   ├── feature_extraction.py      ← Raw packets → NSL-KDD feature vectors
    │   └── logger.py                  ← Structured logging setup
    └── data/
        └── README.md                  ← Dataset download instructions
```

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────┐
│                  LOCAL DEVELOPMENT                      │
├─────────────────┬───────────────────────────────────────┤
│ Frontend        │ cd frontend && npm install             │
│                 │ npm run dev → http://localhost:3000    │
├─────────────────┼───────────────────────────────────────┤
│ Backend         │ cd backend && npm install              │
│                 │ cp .env.example .env  (edit MONGODB)   │
│                 │ npm run dev → http://localhost:5000    │
├─────────────────┼───────────────────────────────────────┤
│ AI Service      │ cd ai-service                          │
│                 │ python -m venv venv                    │
│                 │ venv\Scripts\activate  (Windows)       │
│                 │ source venv/bin/activate  (Mac/Linux)  │
│                 │ pip install -r requirements.txt        │
│                 │ uvicorn main:app --reload --port 8000  │
├─────────────────┼───────────────────────────────────────┤
│ Train ML Model  │ Download KDDTrain+.txt → ai-service/data/│
│                 │ python model/train.py --data ./data/KDDTrain+.txt│
├─────────────────┼───────────────────────────────────────┤
│ Database        │ MongoDB Atlas → Free tier → 512MB      │
│                 │ https://mongodb.com/atlas              │
└─────────────────┴───────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   FREE HOSTING                          │
├─────────────────┬───────────────────────────────────────┤
│ Frontend        │ Vercel → https://vercel.com            │
│                 │ Root Dir: frontend                     │
├─────────────────┼───────────────────────────────────────┤
│ Backend         │ Render → https://render.com            │
│                 │ Root Dir: backend                      │
│                 │ Start: node server.js                  │
├─────────────────┼───────────────────────────────────────┤
│ AI Service      │ Render → https://render.com            │
│                 │ Root Dir: ai-service                   │
│                 │ Start: uvicorn main:app --host 0.0.0.0 --port $PORT│
├─────────────────┼───────────────────────────────────────┤
│ Database        │ MongoDB Atlas → Free tier              │
└─────────────────┴───────────────────────────────────────┘

Health Check URLs:
  Local:  http://localhost:5000/health
          http://localhost:8000/health
          http://localhost:8000/docs

  Prod:   https://YOUR-BACKEND.onrender.com/health
          https://YOUR-AI-SERVICE.onrender.com/docs
```

---

*Built with Next.js 14 · Express · FastAPI · MongoDB · Scikit-learn*
*Dataset: NSL-KDD (University of New Brunswick)*
