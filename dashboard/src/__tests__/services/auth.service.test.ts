/**
 * Auth Service Tests
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { authService } from '../../services/auth.service';
import apiClient from '../../lib/api-client';

// Mock API client
vi.mock('../../lib/api-client', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

describe('AuthService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Clear auth state
    authService.clearAuth();
  });

  describe('login', () => {
    it('successfully logs in with valid credentials', async () => {
      const mockResponse = {
        data: {
          success: true,
          data: {
            user: {
              id: 'user-123',
              email: 'test@example.com',
              name: 'Test User',
            },
            access_token: 'mock-jwt-token',
          },
        },
      };

      vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

      const result = await authService.login({
        email: 'test@example.com',
        password: 'password123',
      });

      expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com',
        password: 'password123',
      });

      expect(result.user.id).toBe('user-123');
      expect(result.token).toBe('mock-jwt-token');
      expect(authService.getToken()).toBe('mock-jwt-token');
      expect(authService.isAuthenticated()).toBe(true);
    });

    it('validates email format', async () => {
      await expect(
        authService.login({
          email: 'invalid-email',
          password: 'password123',
        })
      ).rejects.toThrow();
    });

    it('validates password length', async () => {
      await expect(
        authService.login({
          email: 'test@example.com',
          password: '123',
        })
      ).rejects.toThrow();
    });

    it('sanitizes input', async () => {
      const mockResponse = {
        data: {
          success: true,
          data: {
            user: { id: 'user-123', email: 'test@example.com' },
            access_token: 'mock-token',
          },
        },
      };

      vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

      await authService.login({
        email: '  test@example.com  <script>  ',
        password: 'password123',
      });

      expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com script',
        password: 'password123',
      });
    });

    it('clears auth on login failure', async () => {
      vi.mocked(apiClient.post).mockRejectedValue(new Error('Invalid credentials'));

      await expect(
        authService.login({
          email: 'test@example.com',
          password: 'wrongpassword',
        })
      ).rejects.toThrow();

      expect(authService.getToken()).toBe(null);
      expect(authService.getCurrentUser()).toBe(null);
    });
  });

  describe('getMe', () => {
    it('fetches user profile successfully', async () => {
      const mockUser = {
        id: 'user-123',
        email: 'test@example.com',
        name: 'Test User',
      };

      const mockResponse = {
        data: {
          success: true,
          data: { user: mockUser },
        },
      };

      vi.mocked(apiClient.get).mockResolvedValue(mockResponse);

      const result = await authService.getMe();

      expect(apiClient.get).toHaveBeenCalledWith('/auth/me');
      expect(result).toEqual(mockUser);
      expect(authService.getCurrentUser()).toEqual(mockUser);
    });

    it('clears auth on invalid response', async () => {
      vi.mocked(apiClient.get).mockRejectedValue(new Error('Unauthorized'));

      await expect(authService.getMe()).rejects.toThrow();
      expect(authService.getCurrentUser()).toBe(null);
    });
  });

  describe('logout', () => {
    it('logs out successfully', async () => {
      // Set up authenticated state
      authService.setToken('mock-token');
      authService.setCurrentUser({ id: 'user-123', email: 'test@example.com' });

      vi.mocked(apiClient.post).mockResolvedValue({
        data: { success: true },
      });

      await authService.logout();

      expect(apiClient.post).toHaveBeenCalledWith('/auth/logout');
      expect(authService.getToken()).toBe(null);
      expect(authService.getCurrentUser()).toBe(null);
    });

    it('clears auth even when API call fails', async () => {
      // Set up authenticated state
      authService.setToken('mock-token');
      authService.setCurrentUser({ id: 'user-123', email: 'test@example.com' });

      vi.mocked(apiClient.post).mockRejectedValue(new Error('Network error'));

      await authService.logout();

      expect(authService.getToken()).toBe(null);
      expect(authService.getCurrentUser()).toBe(null);
    });
  });

  describe('authentication state', () => {
    it('manages authentication state correctly', () => {
      expect(authService.isAuthenticated()).toBe(false);

      const mockUser = { id: 'user-123', email: 'test@example.com' };
      authService.setToken('mock-token');
      authService.setCurrentUser(mockUser);

      expect(authService.isAuthenticated()).toBe(true);
      expect(authService.getToken()).toBe('mock-token');
      expect(authService.getCurrentUser()).toEqual(mockUser);

      authService.clearAuth();

      expect(authService.isAuthenticated()).toBe(false);
      expect(authService.getToken()).toBe(null);
      expect(authService.getCurrentUser()).toBe(null);
    });
  });
});