/**
 * Authentication Types
 */

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  data: {
    user: AuthUser;
    access_token: string;
    refresh_token?: string;
  };
}

export interface AuthMeResponse {
  success: boolean;
  data: {
    user: AuthUser;
  };
}

