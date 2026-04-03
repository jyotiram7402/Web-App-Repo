"""
Prediction module for AI Intrusion Detection System.
Loads the trained model and provides single/batch prediction.
"""

import os
import json
import logging
from datetime import datetime, timezone
from typing import Optional, Dict, Any

import joblib
import numpy as np

from model.preprocess import preprocess_single

logger = logging.getLogger(__name__)

# ─── Model State ─────────────────────────────────────────────────────────────

_model = None
_scaler = None
_encoders = None
_feature_names = None
_metadata = None

MODEL_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(MODEL_DIR, "ids_model.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")
ENCODER_PATH = os.path.join(MODEL_DIR, "encoder.pkl")
FEATURE_NAMES_PATH = os.path.join(MODEL_DIR, "feature_names.pkl")
METADATA_PATH = os.path.join(MODEL_DIR, "model_metadata.json")


def load_model() -> bool:
    """Load model artifacts from disk. Returns True on success."""
    global _model, _scaler, _encoders, _feature_names, _metadata

    try:
        if not os.path.exists(MODEL_PATH):
            logger.warning(f"Model file not found: {MODEL_PATH}")
            return False

        _model = joblib.load(MODEL_PATH)
        _scaler = joblib.load(SCALER_PATH)
        _encoders = joblib.load(ENCODER_PATH)
        _feature_names = joblib.load(FEATURE_NAMES_PATH)

        if os.path.exists(METADATA_PATH):
            with open(METADATA_PATH) as f:
                _metadata = json.load(f)

        logger.info(
            f"Model loaded: {_metadata.get('algorithm', 'Unknown')} | "
            f"Accuracy: {_metadata.get('accuracy', 0):.2%} | "
            f"Features: {len(_feature_names)}"
        )
        return True

    except Exception as e:
        logger.error(f"Failed to load model: {e}")
        _model = None
        return False


def is_model_loaded() -> bool:
    """Check if model is loaded and ready."""
    return _model is not None


def predict(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    Predict if a network connection is an intrusion.

    Args:
        features: Dict of feature name → value (matching NetworkFeatures schema)

    Returns:
        Dictionary with prediction, confidence, attack_type, etc.
    """
    global _model, _scaler, _encoders, _feature_names

    if not is_model_loaded():
        # Return a fallback heuristic prediction if model is not loaded
        return _heuristic_predict(features)

    try:
        # Preprocess
        X = preprocess_single(features, _scaler, _encoders, _feature_names)

        # Predict
        prediction = _model.predict(X)[0]
        probabilities = _model.predict_proba(X)[0]
        classes = list(_model.classes_)

        confidence = float(probabilities.max())
        is_intrusion = prediction != "Normal"

        prob_dict = {cls: round(float(prob), 4) for cls, prob in zip(classes, probabilities)}

        return {
            "prediction": str(prediction),
            "confidence": round(confidence, 4),
            "attack_type": str(prediction),
            "is_intrusion": is_intrusion,
            "probabilities": prob_dict,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "model_version": _metadata.get("model_version", "1.0.0") if _metadata else "1.0.0",
        }

    except Exception as e:
        logger.error(f"Prediction error: {e}", exc_info=True)
        raise RuntimeError(f"Prediction failed: {str(e)}")


def get_model_metadata() -> Optional[Dict]:
    """Return model metadata/metrics."""
    if _metadata:
        return _metadata

    # If metadata file exists but model wasn't loaded via load_model()
    if os.path.exists(METADATA_PATH):
        with open(METADATA_PATH) as f:
            return json.load(f)

    return None


def _heuristic_predict(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simple rule-based fallback when model is not available.
    Uses known attack indicators from NSL-KDD domain knowledge.
    """
    src_bytes = features.get("src_bytes", 0)
    dst_bytes = features.get("dst_bytes", 0)
    serror_rate = features.get("serror_rate", 0.0)
    rerror_rate = features.get("rerror_rate", 0.0)
    same_srv_rate = features.get("same_srv_rate", 1.0)
    logged_in = features.get("logged_in", 1)
    count = features.get("count", 1)
    srv_count = features.get("srv_count", 1)
    num_failed_logins = features.get("num_failed_logins", 0)
    root_shell = features.get("root_shell", 0)

    attack_type = "Normal"
    confidence = 0.6
    is_intrusion = False

    # DoS indicators: high connection count, high error rates, low bytes
    if serror_rate > 0.5 and count > 100:
        attack_type = "DoS"
        confidence = 0.7 + serror_rate * 0.2
        is_intrusion = True

    # Probe indicators: many services, low bytes
    elif same_srv_rate < 0.3 and count > 50 and src_bytes < 1000:
        attack_type = "Probe"
        confidence = 0.65
        is_intrusion = True

    # R2L indicators: logged in failed, access files
    elif num_failed_logins > 5 and not logged_in:
        attack_type = "R2L"
        confidence = 0.72
        is_intrusion = True

    # U2R indicators: root shell gained
    elif root_shell == 1:
        attack_type = "U2R"
        confidence = 0.88
        is_intrusion = True

    # High reject rate
    elif rerror_rate > 0.6:
        attack_type = "Probe"
        confidence = 0.60
        is_intrusion = True

    classes = ["DoS", "Normal", "Probe", "R2L", "U2R"]
    probs = {c: 0.05 for c in classes}
    probs["Normal"] = 0.1
    probs[attack_type] = confidence
    # Normalize
    total = sum(probs.values())
    probs = {k: round(v / total, 4) for k, v in probs.items()}

    return {
        "prediction": attack_type,
        "confidence": round(confidence, 4),
        "attack_type": attack_type,
        "is_intrusion": is_intrusion,
        "probabilities": probs,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "model_version": "heuristic-fallback",
    }
