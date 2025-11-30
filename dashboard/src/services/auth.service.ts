/**
 * Secure Authentication Service
 * Replaces localStorage with secure memory-based token storage
 */

import { z } from 'zod';
import apiClient from '../lib/api-client';
import { AuthUser, LoginRequest } from '../types/auth';

// In-memory token storage (secure)
let authToken: string | null = null;
let currentUser: AuthUser | null = null;

// Input validation schemas
const LoginSchema = z.object({
  email: z.string().email('Invalid email format').min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>\"'&]/g, '');
};

export class AuthService {
  private static instance: AuthService;

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  // Get auth token from memory
  getToken(): string | null {
    return authToken;
  }

  // Set auth token in memory
  setToken(token: string): void {
    authToken = token;
  }

  // Clear auth data
  clearAuth(): void {
    authToken = null;
    currentUser = null;
  }

  // Get current user
  getCurrentUser(): AuthUser | null {
    return currentUser;
  }

  // Set current user
  setCurrentUser(user: AuthUser): void {
    currentUser = user;
  }

  // Validate and login
  async login(credentials: LoginRequest): Promise<{ user: AuthUser; token: string }> {
    try {
      // Validate input
      const validatedCredentials = LoginSchema.parse({
        email: sanitizeInput(credentials.email),
        password: credentials.password,
      });

      const response = await apiClient.post('/auth/login', validatedCredentials);

      if (response.data?.success && response.data?.data) {
        const { user, access_token } = response.data.data;
        
        this.setToken(access_token);
        this.setCurrentUser(user);

        return { user, token: access_token };
      }

      throw new Error('Invalid login response');
    } catch (error) {
      this.clearAuth();
      throw error;
    }
  }

  // Get user profile
  async getMe(): Promise<AuthUser> {
    try {
      const response = await apiClient.get('/auth/me');
      
      if (response.data?.success && response.data?.data?.user) {
        const user = response.data.data.user;
        this.setCurrentUser(user);
        return user;
      }

      throw new Error('Invalid user profile response');
    } catch (error) {
      this.clearAuth();
      throw error;
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      if (authToken) {
        await apiClient.post('/auth/logout');
      }
    } catch (error) {
      console.warn('Logout API call failed:', error);
    } finally {
      this.clearAuth();
    }
  }

  // Check if authenticated
  isAuthenticated(): boolean {
    return !!authToken && !!currentUser;
  }
}

export const authService = AuthService.getInstance();