import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import {
  Alert,
  NetworkStats,
  NetworkLog,
  AuthResponse,
  PredictionRequest,
  PredictionResponse,
  ModelMetrics,
  ApiResponse,
  PaginatedResponse,
} from './types';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
const AI_SERVICE_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';

// Backend API instance
const backendApi: AxiosInstance = axios.create({
  baseURL: BACKEND_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// AI Service API instance
const aiApi: AxiosInstance = axios.create({
  baseURL: AI_SERVICE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT token
backendApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('ids_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response interceptor: handle 401
backendApi.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('ids_token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const res = await backendApi.post<ApiResponse<AuthResponse>>('/api/auth/login', {
      email,
      password,
    });
    return res.data.data;
  },

  register: async (
    username: string,
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    const res = await backendApi.post<ApiResponse<AuthResponse>>('/api/auth/register', {
      username,
      email,
      password,
    });
    return res.data.data;
  },
};

// ─── Alerts ──────────────────────────────────────────────────────────────────
export const alertsApi = {
  getAll: async (page = 1, limit = 20, severity?: string): Promise<PaginatedResponse<Alert>> => {
    const params: Record<string, string | number> = { page, limit };
    if (severity) params.severity = severity;
    const res = await backendApi.get<PaginatedResponse<Alert>>('/api/alerts', { params });
    return res.data;
  },

  getById: async (id: string): Promise<Alert> => {
    const res = await backendApi.get<ApiResponse<Alert>>(`/api/alerts/${id}`);
    return res.data.data;
  },

  create: async (alert: Partial<Alert>): Promise<Alert> => {
    const res = await backendApi.post<ApiResponse<Alert>>('/api/alerts', alert);
    return res.data.data;
  },

  update: async (id: string, updates: Partial<Alert>): Promise<Alert> => {
    const res = await backendApi.put<ApiResponse<Alert>>(`/api/alerts/${id}`, updates);
    return res.data.data;
  },

  remove: async (id: string): Promise<void> => {
    await backendApi.delete(`/api/alerts/${id}`);
  },

  resolve: async (id: string): Promise<Alert> => {
    const res = await backendApi.put<ApiResponse<Alert>>(`/api/alerts/${id}`, {
      status: 'RESOLVED',
      resolved: true,
      resolvedAt: new Date().toISOString(),
    });
    return res.data.data;
  },
};

// ─── Network ─────────────────────────────────────────────────────────────────
export const networkApi = {
  getStats: async (): Promise<NetworkStats> => {
    const res = await backendApi.get<ApiResponse<NetworkStats>>('/api/network/stats');
    return res.data.data;
  },

  getLogs: async (page = 1, limit = 50): Promise<PaginatedResponse<NetworkLog>> => {
    const res = await backendApi.get<PaginatedResponse<NetworkLog>>('/api/network/logs', {
      params: { page, limit },
    });
    return res.data;
  },
};

// ─── AI Service ──────────────────────────────────────────────────────────────
export const aiServiceApi = {
  predict: async (data: PredictionRequest): Promise<PredictionResponse> => {
    const res = await aiApi.post<PredictionResponse>('/predict', data);
    return res.data;
  },

  health: async (): Promise<{ status: string; model_loaded: boolean; version: string }> => {
    const res = await aiApi.get('/health');
    return res.data;
  },

  getMetrics: async (): Promise<ModelMetrics> => {
    const res = await aiApi.get<ModelMetrics>('/model/metrics');
    return res.data;
  },

  triggerTraining: async (): Promise<{ message: string; job_id: string }> => {
    const res = await aiApi.post('/train');
    return res.data;
  },
};

export { backendApi, aiApi };
