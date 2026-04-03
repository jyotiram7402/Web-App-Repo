"""
NSL-KDD Dataset Preprocessing Module

Handles loading, cleaning, and feature engineering for the NSL-KDD dataset.
NSL-KDD columns: 41 features + 1 label + 1 difficulty score
"""

import os
import numpy as np
import pandas as pd
from typing import Tuple, List, Optional
from sklearn.preprocessing import StandardScaler, LabelEncoder

# NSL-KDD column names (41 features + label + difficulty)
COLUMN_NAMES = [
    "duration", "protocol_type", "service", "flag", "src_bytes", "dst_bytes",
    "land", "wrong_fragment", "urgent", "hot", "num_failed_logins", "logged_in",
    "num_compromised", "root_shell", "su_attempted", "num_root", "num_file_creations",
    "num_shells", "num_access_files", "num_outbound_cmds", "is_host_login",
    "is_guest_login", "count", "srv_count", "serror_rate", "srv_serror_rate",
    "rerror_rate", "srv_rerror_rate", "same_srv_rate", "diff_srv_rate",
    "srv_diff_host_rate", "dst_host_count", "dst_host_srv_count",
    "dst_host_same_srv_rate", "dst_host_diff_srv_rate", "dst_host_same_src_port_rate",
    "dst_host_srv_diff_host_rate", "dst_host_serror_rate", "dst_host_srv_serror_rate",
    "dst_host_rerror_rate", "dst_host_srv_rerror_rate", "label", "difficulty",
]

# Categorical columns requiring encoding
CATEGORICAL_COLS = ["protocol_type", "service", "flag"]

# Known categories for robust encoding
PROTOCOL_TYPES = ["tcp", "udp", "icmp"]
FLAGS = ["SF", "S0", "REJ", "RSTO", "RSTR", "SH", "S1", "S2", "S3", "OTH", "RSTOS0"]
SERVICES = [
    "http", "smtp", "ftp_data", "ftp", "ssh", "dns", "https", "pop_3",
    "telnet", "finger", "domain_u", "auth", "other", "domain", "mtp", "imap4",
    "login", "netstat", "pm_dump", "ctf", "nntp", "IRC", "X11", "Z39_50",
    "gopher", "uucp", "klogin", "kshell", "echo", "discard", "systat", "daytime",
    "netbios_ssn", "sql_net", "vmnet", "supdup", "name", "efs", "whois", "iso_tsap",
    "uucp_path", "link", "sunrpc", "courier", "exec", "bgp", "csnet_ns", "nnsp",
    "pop_2", "printer", "tim_i", "time", "shell", "remote_job", "rje", "netbios_dgm",
    "netbios_ns", "harvest", "aol", "urh_i", "urp_i", "http_443", "red_i",
    "pm_dump", "icmp",
]

# Attack type mappings (NSL-KDD labels → category)
ATTACK_MAP = {
    "normal": "Normal",
    # DoS attacks
    "back": "DoS", "land": "DoS", "neptune": "DoS", "pod": "DoS",
    "smurf": "DoS", "teardrop": "DoS", "mailbomb": "DoS", "apache2": "DoS",
    "processtable": "DoS", "udpstorm": "DoS",
    # Probe attacks
    "ipsweep": "Probe", "nmap": "Probe", "portsweep": "Probe", "satan": "Probe",
    "mscan": "Probe", "saint": "Probe",
    # R2L attacks
    "ftp_write": "R2L", "guess_passwd": "R2L", "imap": "R2L", "multihop": "R2L",
    "phf": "R2L", "spy": "R2L", "warezclient": "R2L", "warezmaster": "R2L",
    "sendmail": "R2L", "named": "R2L", "snmpgetattack": "R2L",
    "snmpguess": "R2L", "xlock": "R2L", "xsnoop": "R2L", "httptunnel": "R2L",
    # U2R attacks
    "buffer_overflow": "U2R", "loadmodule": "U2R", "perl": "U2R", "rootkit": "U2R",
    "ps": "U2R", "sqlattack": "U2R", "xterm": "U2R",
}


def load_dataset(file_path: str) -> pd.DataFrame:
    """Load NSL-KDD dataset from txt/csv file."""
    if not os.path.exists(file_path):
        raise FileNotFoundError(
            f"Dataset not found at: {file_path}\n"
            "Please download NSL-KDD from:\n"
            "  https://www.unb.ca/cic/datasets/nsl.html\n"
            "Place KDDTrain+.txt in the ai-service/data/ directory."
        )

    df = pd.read_csv(file_path, names=COLUMN_NAMES, header=None)
    print(f"Loaded {len(df):,} samples from {file_path}")
    return df


def map_attack_labels(df: pd.DataFrame) -> pd.DataFrame:
    """Map specific attack names to attack categories."""
    df = df.copy()
    df["attack_type"] = df["label"].str.lower().map(ATTACK_MAP)
    # Assign 'Unknown' to unmapped labels
    df["attack_type"] = df["attack_type"].fillna("Unknown")
    df["is_intrusion"] = (df["attack_type"] != "Normal").astype(int)
    return df


def encode_categoricals(
    df: pd.DataFrame,
    fit: bool = True,
    encoders: Optional[dict] = None,
) -> Tuple[pd.DataFrame, dict]:
    """
    One-hot encode categorical columns.
    Returns (encoded_df, encoders_dict)
    """
    df = df.copy()
    if encoders is None:
        encoders = {}

    for col in CATEGORICAL_COLS:
        if col not in df.columns:
            continue

        df[col] = df[col].str.lower().str.strip()

        if fit:
            dummies = pd.get_dummies(df[col], prefix=col, drop_first=False)
            encoders[col] = list(dummies.columns)
        else:
            # Align to training columns
            dummies = pd.get_dummies(df[col], prefix=col, drop_first=False)
            for expected_col in encoders.get(col, []):
                if expected_col not in dummies.columns:
                    dummies[expected_col] = 0
            dummies = dummies[encoders.get(col, dummies.columns)]

        df = pd.concat([df.drop(columns=[col]), dummies], axis=1)

    return df, encoders


def remove_outliers(df: pd.DataFrame, cols: List[str], threshold: float = 10.0) -> pd.DataFrame:
    """Cap extreme values using z-score thresholding."""
    df = df.copy()
    for col in cols:
        if col in df.columns:
            mean = df[col].mean()
            std = df[col].std()
            if std > 0:
                lower = mean - threshold * std
                upper = mean + threshold * std
                df[col] = df[col].clip(lower, upper)
    return df


def preprocess_dataset(
    df: pd.DataFrame,
    fit: bool = True,
    scaler: Optional[StandardScaler] = None,
    encoders: Optional[dict] = None,
) -> Tuple[np.ndarray, np.ndarray, StandardScaler, dict, List[str]]:
    """
    Full preprocessing pipeline.

    Returns:
        X: Feature matrix
        y: Label array (attack category strings)
        scaler: Fitted StandardScaler
        encoders: Column encoders dict
        feature_names: List of feature names
    """
    df = df.copy()
    df = map_attack_labels(df)

    # Drop non-feature columns
    label_col = df["attack_type"].values
    df = df.drop(columns=["label", "difficulty", "attack_type", "is_intrusion"], errors="ignore")

    # Handle missing values
    df = df.fillna(0)

    # Clip numeric outliers
    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    df = remove_outliers(df, numeric_cols, threshold=10.0)

    # Encode categoricals
    df, encoders = encode_categoricals(df, fit=fit, encoders=encoders)

    feature_names = list(df.columns)
    X = df.values.astype(np.float64)

    # Scale features
    if fit:
        scaler = StandardScaler()
        X = scaler.fit_transform(X)
    else:
        X = scaler.transform(X)

    return X, label_col, scaler, encoders, feature_names


def preprocess_single(
    features: dict,
    scaler: StandardScaler,
    encoders: dict,
    feature_names: List[str],
) -> np.ndarray:
    """
    Preprocess a single prediction request.

    Args:
        features: Dict of feature name → value
        scaler: Fitted scaler
        encoders: Fitted encoders
        feature_names: Expected feature columns

    Returns:
        X: Scaled feature vector (1, n_features)
    """
    df = pd.DataFrame([features])

    # Fill missing numeric columns
    for col in df.columns:
        if col not in CATEGORICAL_COLS:
            df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)

    # Encode categoricals
    df, _ = encode_categoricals(df, fit=False, encoders=encoders)

    # Align to training features
    for col in feature_names:
        if col not in df.columns:
            df[col] = 0.0

    df = df[feature_names]
    X = df.values.astype(np.float64)
    X = scaler.transform(X)
    return X
