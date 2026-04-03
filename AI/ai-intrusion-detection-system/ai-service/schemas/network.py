"""
Pydantic schemas for network traffic data and prediction responses.
Feature names follow the NSL-KDD dataset convention.
"""

from typing import Optional, Dict, List
from pydantic import BaseModel, Field, field_validator
from datetime import datetime


class NetworkFeatures(BaseModel):
    """
    41 features from the NSL-KDD dataset.
    Used as input to the intrusion detection model.
    """

    # Basic features
    duration: float = Field(default=0.0, ge=0, description="Duration of connection (seconds)")
    protocol_type: str = Field(default="tcp", description="Protocol: tcp, udp, icmp")
    service: str = Field(default="http", description="Network service: http, ftp, smtp, ...")
    flag: str = Field(default="SF", description="Status flag of connection")
    src_bytes: int = Field(default=0, ge=0, description="Bytes from source to destination")
    dst_bytes: int = Field(default=0, ge=0, description="Bytes from destination to source")
    land: int = Field(default=0, ge=0, le=1, description="1 if src/dst are same host/port")
    wrong_fragment: int = Field(default=0, ge=0, description="Number of wrong fragments")
    urgent: int = Field(default=0, ge=0, description="Number of urgent packets")

    # Content features
    hot: int = Field(default=0, ge=0, description="Number of hot indicators")
    num_failed_logins: int = Field(default=0, ge=0, description="Number of failed login attempts")
    logged_in: int = Field(default=0, ge=0, le=1, description="1 if logged in successfully")
    num_compromised: int = Field(default=0, ge=0, description="Number of compromised conditions")
    root_shell: int = Field(default=0, ge=0, le=1, description="1 if root shell obtained")
    su_attempted: int = Field(default=0, ge=0, le=1, description="1 if su root command attempted")
    num_root: int = Field(default=0, ge=0, description="Number of root accesses")
    num_file_creations: int = Field(default=0, ge=0, description="Number of file creation operations")
    num_shells: int = Field(default=0, ge=0, description="Number of shell prompts")
    num_access_files: int = Field(default=0, ge=0, description="Number of operations on access control files")
    num_outbound_cmds: int = Field(default=0, ge=0, description="Number of outbound commands in FTP session")
    is_host_login: int = Field(default=0, ge=0, le=1, description="1 if login belongs to hot list")
    is_guest_login: int = Field(default=0, ge=0, le=1, description="1 if guest login")

    # Traffic features
    count: int = Field(default=1, ge=0, description="Connections to same host in past 2 seconds")
    srv_count: int = Field(default=1, ge=0, description="Connections to same service in past 2 seconds")
    serror_rate: float = Field(default=0.0, ge=0, le=1, description="% of connections with SYN errors")
    srv_serror_rate: float = Field(default=0.0, ge=0, le=1)
    rerror_rate: float = Field(default=0.0, ge=0, le=1, description="% of connections with REJ errors")
    srv_rerror_rate: float = Field(default=0.0, ge=0, le=1)
    same_srv_rate: float = Field(default=1.0, ge=0, le=1, description="% of connections to same service")
    diff_srv_rate: float = Field(default=0.0, ge=0, le=1, description="% of connections to different services")
    srv_diff_host_rate: float = Field(default=0.0, ge=0, le=1)

    # Host-based traffic features
    dst_host_count: int = Field(default=1, ge=0, le=255)
    dst_host_srv_count: int = Field(default=1, ge=0, le=255)
    dst_host_same_srv_rate: float = Field(default=1.0, ge=0, le=1)
    dst_host_diff_srv_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_same_src_port_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_srv_diff_host_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_serror_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_srv_serror_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_rerror_rate: float = Field(default=0.0, ge=0, le=1)
    dst_host_srv_rerror_rate: float = Field(default=0.0, ge=0, le=1)

    # Optional metadata (not used in model)
    sourceIP: Optional[str] = Field(default=None)
    destinationIP: Optional[str] = Field(default=None)

    @field_validator("protocol_type")
    @classmethod
    def validate_protocol(cls, v: str) -> str:
        allowed = {"tcp", "udp", "icmp"}
        v = v.lower()
        if v not in allowed:
            return "tcp"
        return v

    class Config:
        json_schema_extra = {
            "example": {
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
                "dst_host_srv_rerror_rate": 0.0,
            }
        }


class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    attack_type: str
    is_intrusion: bool
    probabilities: Dict[str, float]
    timestamp: str
    model_version: str = "1.0.0"


class BatchPredictionRequest(BaseModel):
    samples: List[NetworkFeatures]


class BatchPredictionResponse(BaseModel):
    results: List[PredictionResponse]
    total: int
    intrusions_detected: int
    processing_time_ms: float


class ModelMetricsResponse(BaseModel):
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    confusion_matrix: List[List[int]]
    classification_report: Dict
    model_version: str
    training_samples: int
    feature_count: int
    last_trained: str
    classes: List[str]


class TrainingRequest(BaseModel):
    data_path: Optional[str] = None
    test_size: float = Field(default=0.2, ge=0.1, le=0.4)
    random_state: int = Field(default=42)


class TrainingResponse(BaseModel):
    message: str
    job_id: str
    status: str
    metrics: Optional[Dict] = None


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    version: str
    uptime_seconds: float
    model_path: str
    timestamp: str
