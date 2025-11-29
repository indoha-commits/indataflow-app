/**
 * Auth API endpoints
 */

import apiClient, { extractData, setAuthToken, setAuthUser } from '../api-client';
import { AuthUser, LoginRequest, LoginResponse } from '../../types/auth';

export const authApi = {
  /**
   * Login with email and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<{ success: boolean; data: LoginResponse['data'] }>(
      '/auth/login',
      credentials
    );
    
    const data = extractData(response);
    
    // Store token and user
    if (data.access_token) {
      setAuthToken(data.access_token);
      setAuthUser(data.user);
    }
    
    return { success: true, data };
  },

  /**
   * Get current authenticated user
   */
  async getMe(): Promise<AuthUser> {
    const response = await apiClient.get<{ success: boolean; data: { user: AuthUser } }>(
      '/auth/me'
    );
    
    const data = extractData(response);
    setAuthUser(data.user);
    
    return data.user;
  },

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Always clear local storage, even if API call fails
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  },
};

