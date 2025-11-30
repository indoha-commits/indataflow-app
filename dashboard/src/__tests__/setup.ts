/**
 * Test Setup Configuration
 */

import '@testing-library/jest-dom';
import { beforeAll, afterEach, afterAll } from 'vitest';
import { cleanup } from '@testing-library/react';
import { server } from './mocks/server';

// Mock environment variables
Object.assign(process.env, {
  VITE_BACKEND_URL: 'http://localhost:4000',
  VITE_API_TIMEOUT: '10000',
  VITE_RATE_LIMIT_MAX: '50',
});

// Mock crypto.randomUUID for older Node versions
if (!global.crypto) {
  global.crypto = {
    randomUUID: () => Math.random().toString(36).substring(2, 15),
  } as any;
}

// Start MSW server
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Clean up after each test
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// Stop MSW server
afterAll(() => server.close());