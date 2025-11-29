/**
 * Authentication Hooks
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../lib/api/auth';
import { LoginRequest, AuthUser } from '../types/auth';
import { getAuthUser, clearAuthToken } from '../lib/api-client';
import { useNavigate } from 'react-router-dom';

/**
 * Get current authenticated user
 */
export function useAuth() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Get current user from cache or API
  const { data: user, isLoading, error } = useQuery<AuthUser | null>({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      try {
        return await authApi.getMe();
      } catch (err) {
        // If not authenticated, return null
        return null;
      }
    },
    retry: false,
    staleTime: 10 * 60 * 1000, // 10 minutes
    initialData: getAuthUser(), // Use cached user if available
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onSuccess: (data) => {
      // Update cache with user data
      queryClient.setQueryData(['auth', 'me'], data.data.user);
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Clear cache
      queryClient.clear();
      clearAuthToken();
      navigate('/login');
    },
  });

  const login = (credentials: LoginRequest) => loginMutation.mutate(credentials);
  const logout = () => logoutMutation.mutate();

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    login,
    logout,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
  };
}

