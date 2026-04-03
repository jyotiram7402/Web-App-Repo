"""
AI Intrusion Detection System — FastAPI Service
Provides ML-based intrusion detection using NSL-KDD dataset
"""

import os
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv

from routers import predict, health
from utils.logger import setup_logger

load_dotenv()

logger = setup_logger(__name__)

# ─── App Lifecycle ────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load model on startup, clean up on shutdown."""
    logger.info("Starting AI-IDS service...")

    model_path = os.getenv("MODEL_PATH", "./model/ids_model.pkl")
    if os.path.exists(model_path):
        from model.predict import load_model
        load_model()
        logger.info("Model loaded successfully.")
    else:
        logger.warning(
            f"Model not found at {model_path}. "
            "Run POST /train or python model/train.py to create it."
        )

    yield

    logger.info("Shutting down AI-IDS service.")


# ─── App Setup ────────────────────────────────────────────────────────────────

app = FastAPI(
    title="AI Intrusion Detection System",
    description=(
        "Machine learning-powered network intrusion detection service. "
        "Trained on the NSL-KDD dataset using Logistic Regression with "
        "feature engineering and anomaly detection."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Routers ─────────────────────────────────────────────────────────────────

app.include_router(health.router, tags=["Health"])
app.include_router(predict.router, tags=["Prediction"])

# ─── Root ────────────────────────────────────────────────────────────────────

@app.get("/", tags=["Root"])
async def root():
    return {
        "service": "AI Intrusion Detection System",
        "version": "1.0.0",
        "status": "online",
        "endpoints": {
            "health": "/health",
            "predict": "/predict",
            "model_metrics": "/model/metrics",
            "train": "/train",
            "docs": "/docs",
        },
    }


# ─── Global Exception Handler ────────────────────────────────────────────────

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error", "type": type(exc).__name__},
    )


# ─── Entry Point ─────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", 8000))
    log_level = os.getenv("LOG_LEVEL", "info").lower()

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
        log_level=log_level,
    )
