/**
 * Settings Hooks
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  settingsApi,
  UserProfile,
  NotificationPreferences,
  APIKeys,
} from '../lib/api/settings';

/**
 * Get user profile
 */
export function useProfile() {
  return useQuery({
    queryKey: ['settings', 'profile'],
    queryFn: () => settingsApi.getProfile(),
  });
}

/**
 * Update user profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (profile: Partial<UserProfile>) => settingsApi.updateProfile(profile),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'profile'] });
    },
  });
}

/**
 * Get notification preferences
 */
export function useNotifications() {
  return useQuery({
    queryKey: ['settings', 'notifications'],
    queryFn: () => settingsApi.getNotifications(),
  });
}

/**
 * Update notification preferences
 */
export function useUpdateNotifications() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (preferences: Partial<NotificationPreferences>) =>
      settingsApi.updateNotifications(preferences),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'notifications'] });
    },
  });
}

/**
 * Get API keys
 */
export function useAPIKeys() {
  return useQuery({
    queryKey: ['settings', 'api-keys'],
    queryFn: () => settingsApi.getAPIKeys(),
  });
}

/**
 * Regenerate API keys
 */
export function useRegenerateAPIKeys() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => settingsApi.regenerateAPIKeys(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings', 'api-keys'] });
    },
  });
}

