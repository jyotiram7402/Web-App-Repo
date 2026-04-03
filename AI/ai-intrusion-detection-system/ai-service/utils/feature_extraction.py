"""
Feature extraction utilities for converting raw network packet data
into NSL-KDD compatible feature vectors.
"""

import re
import math
import logging
from typing import Dict, Optional, List
from datetime import datetime

logger = logging.getLogger(__name__)

# Common service port mappings
PORT_TO_SERVICE = {
    21: "ftp",
    22: "ssh",
    23: "telnet",
    25: "smtp",
    53: "domain_u",
    80: "http",
    110: "pop_3",
    143: "imap4",
    443: "https",
    3306: "sql_net",
    5432: "sql_net",
    8080: "http",
    8443: "https",
}


def port_to_service(port: int) -> str:
    """Map port number to NSL-KDD service name."""
    return PORT_TO_SERVICE.get(port, "other")


def extract_features_from_packet(packet: Dict) -> Dict:
    """
    Extract NSL-KDD compatible features from raw packet data.

    Args:
        packet: Raw packet dictionary with fields like:
            src_ip, dst_ip, protocol, dst_port, duration,
            bytes_sent, bytes_recv, packets_sent, packets_recv,
            flags, error_count, ...

    Returns:
        NSL-KDD feature dictionary ready for model inference.
    """
    protocol = str(packet.get("protocol", "tcp")).lower()
    if protocol not in ("tcp", "udp", "icmp"):
        protocol = "tcp"

    dst_port = int(packet.get("dst_port", 80))
    service = packet.get("service") or port_to_service(dst_port)

    src_bytes = int(packet.get("bytes_sent", 0))
    dst_bytes = int(packet.get("bytes_recv", 0))

    count = int(packet.get("connection_count", 1))
    srv_count = int(packet.get("service_count", 1))
    error_count = int(packet.get("error_count", 0))

    serror_rate = min(1.0, error_count / max(count, 1))
    rerror_rate = min(1.0, float(packet.get("reject_rate", 0.0)))

    return {
        "duration": float(packet.get("duration", 0)),
        "protocol_type": protocol,
        "service": service,
        "flag": packet.get("flag", "SF"),
        "src_bytes": src_bytes,
        "dst_bytes": dst_bytes,
        "land": int(
            packet.get("src_ip", "") == packet.get("dst_ip", "")
            and packet.get("src_port") == dst_port
        ),
        "wrong_fragment": int(packet.get("wrong_fragment", 0)),
        "urgent": int(packet.get("urgent_packets", 0)),
        "hot": int(packet.get("hot_indicators", 0)),
        "num_failed_logins": int(packet.get("failed_logins", 0)),
        "logged_in": int(packet.get("logged_in", 0)),
        "num_compromised": int(packet.get("compromised_count", 0)),
        "root_shell": int(packet.get("root_shell", 0)),
        "su_attempted": int(packet.get("su_attempted", 0)),
        "num_root": int(packet.get("root_accesses", 0)),
        "num_file_creations": int(packet.get("file_creations", 0)),
        "num_shells": int(packet.get("shells", 0)),
        "num_access_files": int(packet.get("access_files", 0)),
        "num_outbound_cmds": int(packet.get("outbound_cmds", 0)),
        "is_host_login": int(packet.get("is_host_login", 0)),
        "is_guest_login": int(packet.get("is_guest_login", 0)),
        "count": count,
        "srv_count": srv_count,
        "serror_rate": round(serror_rate, 4),
        "srv_serror_rate": round(float(packet.get("srv_serror_rate", serror_rate)), 4),
        "rerror_rate": round(rerror_rate, 4),
        "srv_rerror_rate": round(float(packet.get("srv_rerror_rate", rerror_rate)), 4),
        "same_srv_rate": round(float(packet.get("same_srv_rate", 1.0)), 4),
        "diff_srv_rate": round(float(packet.get("diff_srv_rate", 0.0)), 4),
        "srv_diff_host_rate": round(float(packet.get("srv_diff_host_rate", 0.0)), 4),
        "dst_host_count": min(255, int(packet.get("dst_host_count", 1))),
        "dst_host_srv_count": min(255, int(packet.get("dst_host_srv_count", 1))),
        "dst_host_same_srv_rate": round(float(packet.get("dst_host_same_srv_rate", 1.0)), 4),
        "dst_host_diff_srv_rate": round(float(packet.get("dst_host_diff_srv_rate", 0.0)), 4),
        "dst_host_same_src_port_rate": round(float(packet.get("dst_host_same_src_port_rate", 0.0)), 4),
        "dst_host_srv_diff_host_rate": round(float(packet.get("dst_host_srv_diff_host_rate", 0.0)), 4),
        "dst_host_serror_rate": round(serror_rate, 4),
        "dst_host_srv_serror_rate": round(serror_rate, 4),
        "dst_host_rerror_rate": round(rerror_rate, 4),
        "dst_host_srv_rerror_rate": round(rerror_rate, 4),
    }


def calculate_traffic_ratios(
    connections: List[Dict],
    window_seconds: int = 2,
) -> Dict:
    """
    Calculate NSL-KDD traffic features from a list of connections
    within a time window.

    Args:
        connections: List of connection dicts with 'service', 'flag', 'timestamp'
        window_seconds: Time window for rate calculations

    Returns:
        Dict with count, srv_count, error rates, etc.
    """
    if not connections:
        return {
            "count": 0,
            "srv_count": 0,
            "serror_rate": 0.0,
            "srv_serror_rate": 0.0,
            "rerror_rate": 0.0,
            "srv_rerror_rate": 0.0,
            "same_srv_rate": 1.0,
            "diff_srv_rate": 0.0,
        }

    count = len(connections)
    ref_service = connections[-1].get("service", "http") if connections else "http"

    same_srv = sum(1 for c in connections if c.get("service") == ref_service)
    syn_errors = sum(1 for c in connections if c.get("flag", "") in ("S0", "S1", "SH"))
    rej_errors = sum(1 for c in connections if c.get("flag", "") in ("REJ", "RSTOS0"))

    return {
        "count": count,
        "srv_count": same_srv,
        "serror_rate": round(syn_errors / max(count, 1), 4),
        "srv_serror_rate": round(syn_errors / max(same_srv, 1), 4),
        "rerror_rate": round(rej_errors / max(count, 1), 4),
        "srv_rerror_rate": round(rej_errors / max(same_srv, 1), 4),
        "same_srv_rate": round(same_srv / max(count, 1), 4),
        "diff_srv_rate": round(1 - (same_srv / max(count, 1)), 4),
    }


def validate_ip(ip: str) -> bool:
    """Validate IPv4 address format."""
    pattern = r"^(\d{1,3}\.){3}\d{1,3}$"
    if not re.match(pattern, ip):
        return False
    return all(0 <= int(octet) <= 255 for octet in ip.split("."))


def entropy(data: bytes) -> float:
    """
    Calculate Shannon entropy of byte sequence.
    High entropy can indicate encrypted or compressed data (potentially malicious).
    """
    if not data:
        return 0.0
    freq = [0] * 256
    for b in data:
        freq[b] += 1
    n = len(data)
    return -sum(
        (f / n) * math.log2(f / n)
        for f in freq
        if f > 0
    )
