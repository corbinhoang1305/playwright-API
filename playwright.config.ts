import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  use: {
    baseURL: process.env.API_BASE_URL || 'https://material.playwrightvn.com/api/user-management/v1',
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'api-tests',
      testMatch: '**/api/**/*.test.ts',
    },
    {
      name: 'smoke-tests',
      testMatch: '**/smoke/**/*.test.ts',
    },
    {
      name: 'regression-tests',
      testMatch: '**/regression/**/*.test.ts',
    },
    {
      name: 'performance-tests',
      testMatch: '**/performance/**/*.test.ts',
    },
  ],
});
