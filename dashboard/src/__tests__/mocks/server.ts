/**
 * Mock Service Worker (MSW) Server
 */

import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { AuthUser } from '../../types/auth';

// Mock user data
const mockUser: AuthUser = {
  id: 'user-123',
  email: 'test@example.com',
  name: 'Test User',
  avatar_url: 'https://example.com/avatar.jpg',
};

// Mock API responses
export const handlers = [
  // Auth endpoints
  http.post('http://localhost:4000/api/auth/login', async ({ request }) => {
    const body = await request.json() as { email: string; password: string };
    
    if (body.email === 'test@example.com' && body.password === 'password123') {
      return HttpResponse.json({
        success: true,
        data: {
          user: mockUser,
          access_token: 'mock-jwt-token',
        },
      });
    }
    
    return HttpResponse.json(
      { success: false, error: 'Invalid credentials' },
      { status: 401 }
    );
  }),

  http.get('http://localhost:4000/api/auth/me', ({ request }) => {
    const authHeader = request.headers.get('authorization');
    
    if (authHeader === 'Bearer mock-jwt-token') {
      return HttpResponse.json({
        success: true,
        data: { user: mockUser },
      });
    }
    
    return HttpResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }),

  http.post('http://localhost:4000/api/auth/logout', () => {
    return HttpResponse.json({
      success: true,
      data: null,
    });
  }),

  // Video endpoints
  http.get('http://localhost:4000/api/video/jobs', () => {
    return HttpResponse.json({
      success: true,
      data: [
        {
          id: 'job-1',
          status: 'completed',
          created_at: '2024-01-01T00:00:00Z',
          video_url: 'https://example.com/video1.mp4',
        },
        {
          id: 'job-2', 
          status: 'processing',
          created_at: '2024-01-01T01:00:00Z',
        },
      ],
    });
  }),

  // Uploads endpoints
  http.get('http://localhost:4000/api/uploads', () => {
    return HttpResponse.json({
      success: true,
      data: [
        {
          id: 'upload-1',
          filename: 'data.csv',
          status: 'completed',
          created_at: '2024-01-01T00:00:00Z',
        },
      ],
    });
  }),

  // Settings endpoints
  http.get('http://localhost:4000/api/settings', () => {
    return HttpResponse.json({
      success: true,
      data: {
        theme: 'dark',
        notifications: true,
        language: 'en',
      },
    });
  }),

  // Billing endpoints
  http.get('http://localhost:4000/api/billing/subscription', () => {
    return HttpResponse.json({
      success: true,
      data: {
        plan: 'pro',
        status: 'active',
        next_billing_date: '2024-02-01T00:00:00Z',
      },
    });
  }),
];

export const server = setupServer(...handlers);