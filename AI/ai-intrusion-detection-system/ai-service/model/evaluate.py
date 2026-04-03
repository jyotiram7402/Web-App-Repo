"""
Model Evaluation Module
Generates comprehensive performance metrics for the IDS model.
"""

import os
import json
import logging
import numpy as np
import pandas as pd

from typing import Dict, List, Optional, Tuple
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix,
    roc_auc_score,
)

logger = logging.getLogger(__name__)

METADATA_PATH = os.path.join(os.path.dirname(__file__), "model_metadata.json")


def evaluate_model(
    model,
    X_test: np.ndarray,
    y_test: np.ndarray,
    classes: Optional[List[str]] = None,
) -> Dict:
    """
    Evaluate a trained model on test data.

    Args:
        model: Fitted scikit-learn model
        X_test: Test feature matrix
        y_test: True labels
        classes: Class names for confusion matrix ordering

    Returns:
        Dictionary with all performance metrics
    """
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test) if hasattr(model, "predict_proba") else None

    if classes is None:
        classes = list(model.classes_) if hasattr(model, "classes_") else sorted(set(y_test))

    accuracy = float(accuracy_score(y_test, y_pred))
    precision = float(precision_score(y_test, y_pred, average="weighted", zero_division=0))
    recall = float(recall_score(y_test, y_pred, average="weighted", zero_division=0))
    f1 = float(f1_score(y_test, y_pred, average="weighted", zero_division=0))
    cm = confusion_matrix(y_test, y_pred, labels=classes).tolist()
    report = classification_report(y_test, y_pred, output_dict=True, zero_division=0)

    # Binary intrusion detection metrics
    binary_true = (np.array(y_test) != "Normal").astype(int)
    binary_pred = (y_pred != "Normal").astype(int)

    binary_accuracy = float(accuracy_score(binary_true, binary_pred))
    binary_precision = float(precision_score(binary_true, binary_pred, zero_division=0))
    binary_recall = float(recall_score(binary_true, binary_pred, zero_division=0))
    binary_f1 = float(f1_score(binary_true, binary_pred, zero_division=0))

    # ROC-AUC for binary classification
    roc_auc = None
    if y_proba is not None:
        try:
            normal_idx = list(classes).index("Normal")
            normal_proba = y_proba[:, normal_idx]
            intrusion_proba = 1 - normal_proba
            roc_auc = float(roc_auc_score(binary_true, intrusion_proba))
        except Exception:
            pass

    metrics = {
        "multiclass": {
            "accuracy": round(accuracy, 4),
            "precision": round(precision, 4),
            "recall": round(recall, 4),
            "f1_score": round(f1, 4),
            "confusion_matrix": cm,
            "classification_report": {
                k: {ik: round(iv, 4) for ik, iv in v.items()}
                if isinstance(v, dict) else round(float(v), 4)
                for k, v in report.items()
            },
        },
        "binary": {
            "accuracy": round(binary_accuracy, 4),
            "precision": round(binary_precision, 4),
            "recall": round(binary_recall, 4),
            "f1_score": round(binary_f1, 4),
            "roc_auc": round(roc_auc, 4) if roc_auc is not None else None,
        },
        "classes": classes,
        "test_samples": len(y_test),
        "class_distribution": {
            cls: int(np.sum(np.array(y_test) == cls)) for cls in classes
        },
    }

    return metrics


def generate_evaluation_report(
    model,
    X_test: np.ndarray,
    y_test: np.ndarray,
    output_path: Optional[str] = None,
) -> Dict:
    """
    Generate and optionally save a full evaluation report.
    """
    classes = list(model.classes_) if hasattr(model, "classes_") else None
    metrics = evaluate_model(model, X_test, y_test, classes)

    logger.info("=" * 50)
    logger.info("Model Evaluation Report")
    logger.info("=" * 50)
    logger.info(f"Test Samples: {metrics['test_samples']:,}")
    logger.info(f"Multiclass Accuracy:  {metrics['multiclass']['accuracy']:.4f}")
    logger.info(f"Multiclass F1-Score:  {metrics['multiclass']['f1_score']:.4f}")
    logger.info(f"Binary Accuracy:      {metrics['binary']['accuracy']:.4f}")
    logger.info(f"Binary Precision:     {metrics['binary']['precision']:.4f}")
    logger.info(f"Binary Recall:        {metrics['binary']['recall']:.4f}")
    logger.info(f"Binary F1-Score:      {metrics['binary']['f1_score']:.4f}")
    if metrics["binary"]["roc_auc"]:
        logger.info(f"ROC-AUC:              {metrics['binary']['roc_auc']:.4f}")

    if output_path:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        with open(output_path, "w") as f:
            json.dump(metrics, f, indent=2)
        logger.info(f"Report saved to: {output_path}")

    return metrics


def get_stored_metrics() -> Optional[Dict]:
    """Load metrics from saved model metadata file."""
    if not os.path.exists(METADATA_PATH):
        return None

    with open(METADATA_PATH) as f:
        metadata = json.load(f)

    return {
        "accuracy": metadata.get("accuracy", 0.0),
        "precision": metadata.get("precision", 0.0),
        "recall": metadata.get("recall", 0.0),
        "f1_score": metadata.get("f1_score", 0.0),
        "confusion_matrix": metadata.get("confusion_matrix", []),
        "classification_report": metadata.get("classification_report", {}),
        "model_version": metadata.get("model_version", "1.0.0"),
        "training_samples": metadata.get("training_samples", 0),
        "feature_count": metadata.get("feature_count", 0),
        "last_trained": metadata.get("last_trained", "Never"),
        "classes": metadata.get("classes", []),
        "cv_accuracy_mean": metadata.get("cv_accuracy_mean", 0.0),
        "cv_accuracy_std": metadata.get("cv_accuracy_std", 0.0),
        "hyperparameters": metadata.get("hyperparameters", {}),
        "training_time_seconds": metadata.get("training_time_seconds", 0.0),
    }
