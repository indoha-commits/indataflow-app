/**
 * Secure API Client
 * Enhanced with security, rate limiting, and proper error handling
 */

import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { logger } from '../utils/logger';

// Environment validation
const EnvSchema = z.object({
  VITE_BACKEND_URL: z.string().url().optional(),
  VITE_API_TIMEOUT: z.string().optional(),
  VITE_RATE_LIMIT_MAX: z.string().optional(),
});

const env = EnvSchema.parse({
  VITE_BACKEND_URL: import.meta.env.VITE_BACKEND_URL,
  VITE_API_TIMEOUT: import.meta.env.VITE_API_TIMEOUT,
  VITE_RATE_LIMIT_MAX: import.meta.env.VITE_RATE_LIMIT_MAX,
});

const BACKEND_URL = env.VITE_BACKEND_URL || 'http://localhost:4000';
const API_TIMEOUT = parseInt(env.VITE_API_TIMEOUT || '30000');

// Rate limiting
class RateLimiter {
  private requests: number[] = [];
  private readonly maxRequests = parseInt(env.VITE_RATE_LIMIT_MAX || '100');
  private readonly windowMs = 60000; // 1 minute

  canMakeRequest(): boolean {
    const now = Date.now();
    this.requests = this.requests.filter(time => now - time < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      logger.warn('Rate limit exceeded', { requests: this.requests.length }, 'API_CLIENT');
      return false;
    }
    
    this.requests.push(now);
    return true;
  }
}

const rateLimiter = new RateLimiter();

// Create axios instance with security headers
const apiClient: AxiosInstance = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
  timeout: API_TIMEOUT,
  withCredentials: false, // Use token-based auth instead
});

// Request interceptor - Add auth token and rate limiting
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Rate limiting check
    if (!rateLimiter.canMakeRequest()) {
      return Promise.reject(new Error('Rate limit exceeded. Please try again later.'));
    }

    // Add auth token from secure storage
    const token = authService.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add request ID for tracking
    config.headers['X-Request-ID'] = crypto.randomUUID?.() || Math.random().toString(36);
    
    logger.debug('API Request', { method: config.method, url: config.url }, 'API_CLIENT');
    return config;
  },
  (error: AxiosError) => {
    logger.error('Request interceptor error', error, 'API_CLIENT');
    return Promise.reject(error);
  }
);

// Response interceptor - Enhanced error handling
apiClient.interceptors.response.use(
  (response) => {
    logger.debug('API Response', { status: response.status, url: response.config.url }, 'API_CLIENT');
    return response;
  },
  async (error: AxiosError) => {
    const status = error.response?.status;
    const url = error.config?.url;
    
    logger.error('API Error', { status, url, message: error.message }, 'API_CLIENT');
    
    // Handle specific error cases
    switch (status) {
      case 401:
        // Unauthorized - clear auth and redirect
        authService.clearAuth();
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        break;
      
      case 403:
        logger.warn('Access forbidden', { url }, 'API_CLIENT');
        break;
        
      case 429:
        logger.warn('Rate limit exceeded by server', { url }, 'API_CLIENT');
        break;
        
      case 500:
      case 502:
      case 503:
      case 504:
        logger.error('Server error', { status, url }, 'API_CLIENT');
        break;
    }
    
    return Promise.reject(error);
  }
);

// Safe data extraction with validation
export function extractData<T>(response: { data: { success: boolean; data: T } }): T {
  try {
    if (response?.data?.success && response.data.data !== undefined) {
      return response.data.data;
    }
    throw new Error('Invalid API response format');
  } catch (error) {
    logger.error('Data extraction failed', error, 'API_CLIENT');
    throw new Error('Failed to process server response');
  }
}

// Safe async wrapper
export async function safeAsync<T>(
  operation: () => Promise<T>,
  context: string = 'API'
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    logger.error(`Safe async operation failed: ${context}`, error, 'API_CLIENT');
    throw error;
  }
}

export default apiClient;

