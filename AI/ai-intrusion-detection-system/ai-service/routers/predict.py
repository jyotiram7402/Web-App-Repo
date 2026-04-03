"""
Prediction router for the AI-IDS FastAPI service.
"""

import time
import logging
import asyncio
from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, HTTPException, BackgroundTasks

from schemas.network import (
    NetworkFeatures,
    PredictionResponse,
    BatchPredictionRequest,
    BatchPredictionResponse,
    ModelMetricsResponse,
    TrainingRequest,
    TrainingResponse,
)
from model.predict import predict, is_model_loaded, get_model_metadata
from model.evaluate import get_stored_metrics

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/predict", response_model=PredictionResponse, summary="Predict intrusion")
async def predict_intrusion(features: NetworkFeatures):
    """
    Analyze a network connection and predict whether it is an intrusion.

    Returns:
    - **prediction**: Attack category (Normal, DoS, Probe, R2L, U2R)
    - **confidence**: Model confidence (0.0–1.0)
    - **is_intrusion**: Boolean flag
    - **probabilities**: Per-class probability distribution
    """
    try:
        feature_dict = features.model_dump(exclude={"sourceIP", "destinationIP"})
        result = predict(feature_dict)
        return PredictionResponse(**result)
    except Exception as e:
        logger.error(f"Prediction error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")


@router.post(
    "/predict/batch",
    response_model=BatchPredictionResponse,
    summary="Batch predict intrusions",
)
async def batch_predict(request: BatchPredictionRequest):
    """
    Predict intrusions for multiple network connections in one request.
    Maximum 1000 samples per request.
    """
    if len(request.samples) > 1000:
        raise HTTPException(status_code=400, detail="Maximum 1000 samples per batch request")

    start_time = time.perf_counter()
    results = []
    intrusion_count = 0

    for sample in request.samples:
        try:
            feature_dict = sample.model_dump(exclude={"sourceIP", "destinationIP"})
            result = predict(feature_dict)
            pred_resp = PredictionResponse(**result)
            results.append(pred_resp)
            if pred_resp.is_intrusion:
                intrusion_count += 1
        except Exception as e:
            logger.warning(f"Batch prediction error for sample: {e}")
            # Return a default response for failed samples
            results.append(
                PredictionResponse(
                    prediction="Unknown",
                    confidence=0.0,
                    attack_type="Unknown",
                    is_intrusion=False,
                    probabilities={},
                    timestamp=datetime.now(timezone.utc).isoformat(),
                    model_version="1.0.0",
                )
            )

    elapsed_ms = (time.perf_counter() - start_time) * 1000

    return BatchPredictionResponse(
        results=results,
        total=len(results),
        intrusions_detected=intrusion_count,
        processing_time_ms=round(elapsed_ms, 2),
    )


@router.get(
    "/model/metrics",
    response_model=ModelMetricsResponse,
    summary="Get model performance metrics",
)
async def get_metrics():
    """
    Retrieve performance metrics from the last trained model.
    """
    metrics = get_stored_metrics()

    if not metrics:
        # Return placeholder metrics if model hasn't been trained
        raise HTTPException(
            status_code=404,
            detail=(
                "No model metrics found. "
                "Please train the model first using POST /train or run: "
                "python model/train.py --data ./data/KDDTrain+.txt"
            ),
        )

    return ModelMetricsResponse(
        accuracy=metrics["accuracy"],
        precision=metrics["precision"],
        recall=metrics["recall"],
        f1_score=metrics["f1_score"],
        confusion_matrix=metrics["confusion_matrix"],
        classification_report=metrics["classification_report"],
        model_version=metrics["model_version"],
        training_samples=metrics["training_samples"],
        feature_count=metrics["feature_count"],
        last_trained=metrics["last_trained"],
        classes=metrics["classes"],
    )


def _run_training_task(data_path: str, test_size: float, random_state: int):
    """Background task to run model training."""
    try:
        from model.train import train
        from model.predict import load_model

        logger.info(f"Background training started with data: {data_path}")
        metrics = train(data_path=data_path, test_size=test_size, random_state=random_state)
        load_model()
        logger.info(f"Background training completed. Accuracy: {metrics['accuracy']:.4f}")
    except Exception as e:
        logger.error(f"Background training failed: {e}", exc_info=True)


@router.post("/train", response_model=TrainingResponse, summary="Trigger model training")
async def trigger_training(
    request: TrainingRequest,
    background_tasks: BackgroundTasks,
):
    """
    Trigger model training in the background.

    Requires NSL-KDD dataset at the specified path.
    Training runs asynchronously — check /health for model status.
    """
    import os
    import uuid

    data_path = request.data_path or os.getenv("DATA_PATH", "./data/KDDTrain+.txt")

    if not os.path.exists(data_path):
        raise HTTPException(
            status_code=404,
            detail=(
                f"Training data not found at: {data_path}\n"
                "Download NSL-KDD from: https://www.unb.ca/cic/datasets/nsl.html"
            ),
        )

    job_id = str(uuid.uuid4())[:8]

    background_tasks.add_task(
        _run_training_task,
        data_path=data_path,
        test_size=request.test_size,
        random_state=request.random_state,
    )

    logger.info(f"Training job {job_id} queued.")

    return TrainingResponse(
        message=f"Training started in background. Job ID: {job_id}",
        job_id=job_id,
        status="RUNNING",
    )
