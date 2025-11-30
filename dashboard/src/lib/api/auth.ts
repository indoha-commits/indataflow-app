/**
 * Auth API endpoints - Updated for secure auth service
 */

import apiClient, { extractData } from '../api-client';
import { AuthUser, LoginRequest, LoginResponse } from '../../types/auth';
import { logger } from '../../utils/logger';
import { authService } from '../../services/auth.service';

export const authApi = {
  /**
   * Login with email and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      logger.debug('Auth API login attempt', { email: credentials.email }, 'AUTH_API');
      
      const response = await apiClient.post<{ success: boolean; data: LoginResponse['data'] }>(
        '/auth/login',
        credentials
      );
      
      const data = extractData(response);
      
      logger.info('Auth API login successful', { userId: data.user.id }, 'AUTH_API');
      
      return { success: true, data };
    } catch (error) {
      logger.error('Auth API login failed', error, 'AUTH_API');
      throw error;
    }
  },

  /**
   * Get current authenticated user
   */
  async getMe(): Promise<AuthUser> {
    try {
      const response = await apiClient.get<{ success: boolean; data: { user: AuthUser } }>(
        '/auth/me'
      );
      
      const data = extractData(response);
      
      logger.debug('Auth API user profile fetched', { userId: data.user.id }, 'AUTH_API');
      
      return data.user;
    } catch (error) {
      logger.error('Auth API user profile fetch failed', error, 'AUTH_API');
      throw error;
    }
  },

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      logger.debug('Auth API logout attempt', {}, 'AUTH_API');
      
      if (authService.getToken()) {
        await apiClient.post('/auth/logout');
      }
      
      logger.info('Auth API logout successful', {}, 'AUTH_API');
    } catch (error) {
      logger.warn('Auth API logout failed, but continuing with local cleanup', error, 'AUTH_API');
    }
  },
};

