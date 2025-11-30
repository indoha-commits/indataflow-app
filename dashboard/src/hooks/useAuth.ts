/**
 * Enhanced Authentication Hooks
 * Secure authentication with proper error handling and logging
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect } from 'react';
import { authService } from '../services/auth.service';
import { LoginRequest, AuthUser } from '../types/auth';
import { logger } from '../utils/logger';
import { safeAsync } from '../lib/api-client';

/**
 * Enhanced authentication hook with security improvements
 */
export function useAuth() {
  const queryClient = useQueryClient();

  // Get current user from secure storage or API
  const { data: user, isLoading, error, refetch } = useQuery<AuthUser | null>({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      return safeAsync(async () => {
        if (!authService.isAuthenticated()) {
          return null;
        }
        return await authService.getMe();
      }, 'AUTH_USER_FETCH');
    },
    retry: (failureCount, error) => {
      // Don't retry on 401/403 errors
      if (error && typeof error === 'object' && 'response' in error) {
        const status = (error as any).response?.status;
        if (status === 401 || status === 403) {
          return false;
        }
      }
      return failureCount < 2;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
    initialData: authService.getCurrentUser(),
  });

  // Login mutation with enhanced error handling
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      return safeAsync(async () => {
        const result = await authService.login(credentials);
        logger.info('User login successful', { userId: result.user.id }, 'AUTH');
        return result;
      }, 'AUTH_LOGIN');
    },
    onSuccess: (data) => {
      // Update cache with user data
      queryClient.setQueryData(['auth', 'me'], data.user);
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
    onError: (error) => {
      logger.error('Login failed', error, 'AUTH');
      authService.clearAuth();
    },
  });

  // Logout mutation with cleanup
  const logoutMutation = useMutation({
    mutationFn: async () => {
      return safeAsync(async () => {
        await authService.logout();
        logger.info('User logout successful', {}, 'AUTH');
      }, 'AUTH_LOGOUT');
    },
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear();
      queryClient.setQueryData(['auth', 'me'], null);
      
      // Redirect to login
      window.location.href = '/login';
    },
    onError: (error) => {
      logger.error('Logout failed', error, 'AUTH');
      // Still clear auth even if API call fails
      authService.clearAuth();
      queryClient.clear();
      window.location.href = '/login';
    },
  });

  // Token validation on mount and focus
  useEffect(() => {
    const validateToken = async () => {
      if (authService.isAuthenticated()) {
        try {
          await refetch();
        } catch (error) {
          logger.warn('Token validation failed, clearing auth', error, 'AUTH');
          authService.clearAuth();
          queryClient.setQueryData(['auth', 'me'], null);
        }
      }
    };

    validateToken();

    // Validate token when page becomes visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        validateToken();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [refetch, queryClient]);

  // Memoized functions
  const login = useCallback((credentials: LoginRequest) => {
    loginMutation.mutate(credentials);
  }, [loginMutation]);

  const logout = useCallback(() => {
    logoutMutation.mutate();
  }, [logoutMutation]);

  const isAuthenticated = Boolean(user && authService.isAuthenticated());

  return {
    user: user ?? null,
    isLoading,
    isAuthenticated,
    error,
    login,
    logout,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
    refetch,
  };
}

