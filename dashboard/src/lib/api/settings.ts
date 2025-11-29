/**
 * Settings API endpoints
 */

import apiClient, { extractData } from '../api-client';

export interface UserProfile {
  name?: string;
  avatar_url?: string;
  email: string;
}

export interface NotificationPreferences {
  billing: boolean;
  uploads: boolean;
}

export interface APIKeys {
  public_key: string;
  secret_key: string;
}

export const settingsApi = {
  /**
   * Get user profile
   */
  async getProfile(): Promise<UserProfile> {
    const response = await apiClient.get<{
      success: boolean;
      data: UserProfile;
    }>('/settings/profile');
    
    return extractData(response);
  },

  /**
   * Update user profile
   */
  async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    const response = await apiClient.put<{
      success: boolean;
      data: UserProfile;
    }>('/settings/profile', profile);
    
    return extractData(response);
  },

  /**
   * Get notification preferences
   */
  async getNotifications(): Promise<NotificationPreferences> {
    const response = await apiClient.get<{
      success: boolean;
      data: NotificationPreferences;
    }>('/settings/notifications');
    
    return extractData(response);
  },

  /**
   * Update notification preferences
   */
  async updateNotifications(
    preferences: Partial<NotificationPreferences>
  ): Promise<NotificationPreferences> {
    const response = await apiClient.put<{
      success: boolean;
      data: NotificationPreferences;
    }>('/settings/notifications', preferences);
    
    return extractData(response);
  },

  /**
   * Get API keys
   */
  async getAPIKeys(): Promise<APIKeys> {
    const response = await apiClient.get<{
      success: boolean;
      data: APIKeys;
    }>('/settings/api-keys');
    
    return extractData(response);
  },

  /**
   * Regenerate API keys
   */
  async regenerateAPIKeys(): Promise<APIKeys> {
    const response = await apiClient.post<{
      success: boolean;
      data: APIKeys;
    }>('/settings/api-keys/regenerate');
    
    return extractData(response);
  },
};

