export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AlertStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE';

export type AttackType =
  | 'DoS'
  | 'Probe'
  | 'R2L'
  | 'U2R'
  | 'Normal'
  | 'Unknown';

export interface Alert {
  _id: string;
  title: string;
  description: string;
  severity: SeverityLevel;
  status: AlertStatus;
  attackType: AttackType;
  sourceIP: string;
  destinationIP: string;
  port: number;
  protocol: string;
  timestamp: string;
  confidence: number;
  resolved: boolean;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NetworkLog {
  _id: string;
  sourceIP: string;
  destinationIP: string;
  protocol: string;
  port: number;
  duration: number;
  bytesIn: number;
  bytesOut: number;
  packetsIn: number;
  packetsOut: number;
  flags: string[];
  timestamp: string;
  predicted?: boolean;
  prediction?: string;
  confidence?: number;
}

export interface NetworkStats {
  totalPackets: number;
  totalBytes: number;
  activeConnections: number;
  blockedAttempts: number;
  alertsToday: number;
  criticalAlerts: number;
  trafficData: TrafficDataPoint[];
  protocolDistribution: ProtocolDataPoint[];
  severityBreakdown: SeverityDataPoint[];
  topAttackers: AttackerInfo[];
}

export interface TrafficDataPoint {
  time: string;
  inbound: number;
  outbound: number;
  blocked: number;
}

export interface ProtocolDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface SeverityDataPoint {
  name: string;
  count: number;
  color: string;
}

export interface AttackerInfo {
  ip: string;
  count: number;
  lastSeen: string;
  country: string;
}

export interface PredictionRequest {
  duration: number;
  protocol_type: string;
  service: string;
  flag: string;
  src_bytes: number;
  dst_bytes: number;
  land: number;
  wrong_fragment: number;
  urgent: number;
  hot: number;
  num_failed_logins: number;
  logged_in: number;
  num_compromised: number;
  root_shell: number;
  su_attempted: number;
  num_root: number;
  num_file_creations: number;
  num_shells: number;
  num_access_files: number;
  num_outbound_cmds: number;
  is_host_login: number;
  is_guest_login: number;
  count: number;
  srv_count: number;
  serror_rate: number;
  srv_serror_rate: number;
  rerror_rate: number;
  srv_rerror_rate: number;
  same_srv_rate: number;
  diff_srv_rate: number;
  srv_diff_host_rate: number;
  dst_host_count: number;
  dst_host_srv_count: number;
  dst_host_same_srv_rate: number;
  dst_host_diff_srv_rate: number;
  dst_host_same_src_port_rate: number;
  dst_host_srv_diff_host_rate: number;
  dst_host_serror_rate: number;
  dst_host_srv_serror_rate: number;
  dst_host_rerror_rate: number;
  dst_host_srv_rerror_rate: number;
}

export interface PredictionResponse {
  prediction: string;
  confidence: number;
  attack_type: string;
  is_intrusion: boolean;
  probabilities: Record<string, number>;
  timestamp: string;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
  confusion_matrix: number[][];
  classification_report: Record<string, Record<string, number>>;
  model_version: string;
  training_samples: number;
  feature_count: number;
  last_trained: string;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'analyst' | 'viewer';
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
