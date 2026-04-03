"""
Health check router.
"""

import os
import time
import logging
from datetime import datetime, timezone

from fastapi import APIRouter
from schemas.network import HealthResponse
from model.predict import is_model_loaded, get_model_metadata

logger = logging.getLogger(__name__)
router = APIRouter()

START_TIME = time.time()


@router.get("/health", response_model=HealthResponse, summary="Health check")
async def health_check():
    """
    Returns service health status and model loading state.
    Used by Docker health checks, load balancers, and monitoring.
    """
    model_path = os.getenv("MODEL_PATH", "./model/ids_model.pkl")
    metadata = get_model_metadata()
    model_version = metadata.get("model_version", "unloaded") if metadata else "unloaded"

    return HealthResponse(
        status="healthy" if is_model_loaded() else "degraded",
        model_loaded=is_model_loaded(),
        version=model_version,
        uptime_seconds=round(time.time() - START_TIME, 1),
        model_path=model_path,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


@router.get("/health/ready", summary="Readiness check")
async def readiness():
    """
    Kubernetes-style readiness probe.
    Returns 200 if ready to serve traffic, 503 otherwise.
    """
    from fastapi.responses import JSONResponse

    if is_model_loaded():
        return JSONResponse(
            status_code=200,
            content={"ready": True, "message": "Service is ready to accept requests"},
        )
    else:
        return JSONResponse(
            status_code=503,
            content={
                "ready": False,
                "message": "Model not loaded. Run POST /train first.",
            },
        )


@router.get("/health/live", summary="Liveness check")
async def liveness():
    """
    Kubernetes-style liveness probe.
    Always returns 200 as long as the process is running.
    """
    return {
        "alive": True,
        "uptime_seconds": round(time.time() - START_TIME, 1),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
