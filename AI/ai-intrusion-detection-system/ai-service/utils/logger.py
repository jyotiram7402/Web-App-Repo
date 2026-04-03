"""
Logging configuration for the AI-IDS service.
"""

import os
import logging
import sys
from datetime import datetime


def setup_logger(name: str, level: str = None) -> logging.Logger:
    """
    Configure and return a logger with consistent formatting.

    Args:
        name: Logger name (typically __name__)
        level: Log level string (DEBUG, INFO, WARNING, ERROR)

    Returns:
        Configured Logger instance
    """
    log_level_str = level or os.getenv("LOG_LEVEL", "INFO")
    log_level = getattr(logging, log_level_str.upper(), logging.INFO)

    logger = logging.getLogger(name)
    logger.setLevel(log_level)

    # Avoid duplicate handlers
    if logger.handlers:
        return logger

    # Console handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(log_level)

    formatter = logging.Formatter(
        fmt="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
    )
    console_handler.setFormatter(formatter)
    logger.addHandler(console_handler)

    # File handler (optional)
    log_dir = os.getenv("LOG_DIR", "")
    if log_dir:
        os.makedirs(log_dir, exist_ok=True)
        log_file = os.path.join(log_dir, f"ai_ids_{datetime.now().strftime('%Y%m%d')}.log")
        file_handler = logging.FileHandler(log_file, encoding="utf-8")
        file_handler.setLevel(log_level)
        file_handler.setFormatter(formatter)
        logger.addHandler(file_handler)

    return logger


class RequestLogger:
    """Middleware-style request/response logger."""

    def __init__(self):
        self.logger = setup_logger("request")

    def log_request(self, method: str, path: str, client: str = "unknown"):
        self.logger.info(f"→ {method} {path} from {client}")

    def log_response(self, method: str, path: str, status: int, duration_ms: float):
        level = logging.WARNING if status >= 400 else logging.INFO
        self.logger.log(
            level,
            f"← {method} {path} [{status}] {duration_ms:.1f}ms",
        )

    def log_prediction(
        self,
        prediction: str,
        confidence: float,
        is_intrusion: bool,
        source_ip: str = "unknown",
    ):
        if is_intrusion:
            self.logger.warning(
                f"INTRUSION DETECTED | {prediction} | "
                f"confidence={confidence:.2%} | src={source_ip}"
            )
        else:
            self.logger.debug(
                f"Normal traffic | confidence={confidence:.2%} | src={source_ip}"
            )


# Module-level singleton
request_logger = RequestLogger()
