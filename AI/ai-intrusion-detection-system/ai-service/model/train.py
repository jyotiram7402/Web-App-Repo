"""
Model Training Script for AI Intrusion Detection System

Trains a Logistic Regression classifier on the NSL-KDD dataset.

Usage:
    python model/train.py
    python model/train.py --data ./data/KDDTrain+.txt --test-size 0.2

Dataset:
    Download NSL-KDD from https://www.unb.ca/cic/datasets/nsl.html
    Place KDDTrain+.txt and KDDTest+.txt in ai-service/data/
"""

import os
import sys
import time
import json
import argparse
import logging
import joblib
import numpy as np
import pandas as pd

from datetime import datetime
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix,
)
from sklearn.pipeline import Pipeline

# Add project root to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from model.preprocess import load_dataset, preprocess_dataset
from model.evaluate import generate_evaluation_report

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler()],
)
logger = logging.getLogger(__name__)

# Paths
MODEL_DIR = os.path.join(os.path.dirname(__file__))
MODEL_PATH = os.path.join(MODEL_DIR, "ids_model.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")
ENCODER_PATH = os.path.join(MODEL_DIR, "encoder.pkl")
METADATA_PATH = os.path.join(MODEL_DIR, "model_metadata.json")
FEATURE_NAMES_PATH = os.path.join(MODEL_DIR, "feature_names.pkl")


def train(
    data_path: str,
    test_size: float = 0.2,
    random_state: int = 42,
    max_iter: int = 1000,
) -> dict:
    """
    Train Logistic Regression on NSL-KDD data.

    Returns:
        Dictionary with model performance metrics.
    """
    start_time = time.time()
    logger.info("=" * 60)
    logger.info("AI-IDS Model Training")
    logger.info("=" * 60)

    # ── Load Data ─────────────────────────────────────────────────
    logger.info(f"Loading dataset from: {data_path}")
    df = load_dataset(data_path)
    logger.info(f"Dataset shape: {df.shape}")
    logger.info(f"Label distribution:\n{df['label'].value_counts().head(10)}")

    # ── Preprocess ────────────────────────────────────────────────
    logger.info("Preprocessing features...")
    X, y, scaler, encoders, feature_names = preprocess_dataset(df, fit=True)
    logger.info(f"Feature matrix shape: {X.shape}")
    logger.info(f"Classes: {np.unique(y)}")

    # ── Split ─────────────────────────────────────────────────────
    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=test_size,
        random_state=random_state,
        stratify=y,
    )
    logger.info(f"Train: {len(X_train):,} | Test: {len(X_test):,}")

    # ── Train Model ───────────────────────────────────────────────
    logger.info("Training Logistic Regression...")
    model = LogisticRegression(
        multi_class="multinomial",
        solver="lbfgs",
        max_iter=max_iter,
        random_state=random_state,
        C=1.0,
        class_weight="balanced",
        n_jobs=-1,
    )
    model.fit(X_train, y_train)
    logger.info("Training complete.")

    # ── Cross-Validation ─────────────────────────────────────────
    logger.info("Running 5-fold cross-validation...")
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=random_state)
    cv_scores = cross_val_score(model, X_train, y_train, cv=cv, scoring="accuracy", n_jobs=-1)
    logger.info(f"CV Accuracy: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

    # ── Evaluate ─────────────────────────────────────────────────
    y_pred = model.predict(X_test)
    classes = list(model.classes_)

    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred, average="weighted", zero_division=0)
    recall = recall_score(y_test, y_pred, average="weighted", zero_division=0)
    f1 = f1_score(y_test, y_pred, average="weighted", zero_division=0)
    cm = confusion_matrix(y_test, y_pred, labels=classes).tolist()
    report = classification_report(y_test, y_pred, output_dict=True, zero_division=0)

    logger.info(f"Test Accuracy:  {accuracy:.4f}")
    logger.info(f"Test Precision: {precision:.4f}")
    logger.info(f"Test Recall:    {recall:.4f}")
    logger.info(f"Test F1-Score:  {f1:.4f}")

    elapsed = time.time() - start_time

    # ── Save Artifacts ────────────────────────────────────────────
    os.makedirs(MODEL_DIR, exist_ok=True)

    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    joblib.dump(encoders, ENCODER_PATH)
    joblib.dump(feature_names, FEATURE_NAMES_PATH)

    metadata = {
        "model_version": "1.0.0",
        "algorithm": "LogisticRegression",
        "last_trained": datetime.utcnow().isoformat(),
        "training_samples": len(X_train),
        "test_samples": len(X_test),
        "feature_count": X.shape[1],
        "classes": classes,
        "accuracy": round(accuracy, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1_score": round(f1, 4),
        "cv_accuracy_mean": round(float(cv_scores.mean()), 4),
        "cv_accuracy_std": round(float(cv_scores.std()), 4),
        "confusion_matrix": cm,
        "classification_report": {
            k: {ik: round(iv, 4) for ik, iv in v.items()}
            if isinstance(v, dict) else round(v, 4)
            for k, v in report.items()
        },
        "training_time_seconds": round(elapsed, 2),
        "data_path": data_path,
        "test_size": test_size,
        "random_state": random_state,
        "hyperparameters": {
            "C": 1.0,
            "max_iter": max_iter,
            "solver": "lbfgs",
            "class_weight": "balanced",
        },
    }

    with open(METADATA_PATH, "w") as f:
        json.dump(metadata, f, indent=2)

    logger.info(f"\nModel saved to:    {MODEL_PATH}")
    logger.info(f"Scaler saved to:   {SCALER_PATH}")
    logger.info(f"Metadata saved to: {METADATA_PATH}")
    logger.info(f"Training time:     {elapsed:.1f}s")
    logger.info("=" * 60)

    return metadata


def main():
    parser = argparse.ArgumentParser(description="Train AI-IDS Logistic Regression model")
    parser.add_argument(
        "--data",
        type=str,
        default=os.getenv("DATA_PATH", "./data/KDDTrain+.txt"),
        help="Path to NSL-KDD training data file",
    )
    parser.add_argument(
        "--test-size",
        type=float,
        default=0.2,
        help="Fraction of data for testing (default: 0.2)",
    )
    parser.add_argument(
        "--random-state",
        type=int,
        default=42,
        help="Random seed for reproducibility",
    )
    parser.add_argument(
        "--max-iter",
        type=int,
        default=1000,
        help="Maximum iterations for LogisticRegression",
    )
    args = parser.parse_args()

    try:
        metrics = train(
            data_path=args.data,
            test_size=args.test_size,
            random_state=args.random_state,
            max_iter=args.max_iter,
        )
        print(f"\nTraining completed successfully!")
        print(f"  Accuracy:  {metrics['accuracy']:.2%}")
        print(f"  F1-Score:  {metrics['f1_score']:.2%}")
    except FileNotFoundError as e:
        logger.error(str(e))
        sys.exit(1)
    except Exception as e:
        logger.error(f"Training failed: {e}", exc_info=True)
        sys.exit(1)


if __name__ == "__main__":
    main()
