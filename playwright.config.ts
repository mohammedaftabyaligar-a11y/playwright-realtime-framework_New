import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

// Use BASE_URL from .env when available. If no value is provided, fallback to Amazon.
const baseURL = process.env.BASE_URL || 'https://www.amazon.com';

export default defineConfig({

  testDir: './tests',

  // Maximum time for the whole test.
  timeout: 60_000,

  // How many times a failing test should retry.
  retries: process.env.CI ? 2 : 1,

  // Allow tests to run in parallel when they are independent.
  fullyParallel: true,

  // Reporters help generate readable output after tests run.
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
  ],

  use: {
    // The base URL for page.goto('/').
    baseURL,

    // Run tests in headless mode by default.
    headless: true,

    // Standard browser window size for tests.
    viewport: { width: 1280, height: 720 },

    // Maximum time for each Playwright action.
    actionTimeout: 10_000,

    // Capture screenshots only when a test fails.
    screenshot: 'only-on-failure',

    // Preserve videos only when a test fails.
    video: 'retain-on-failure',

    // Save traces only on failed tests.
    trace: 'retain-on-failure',
  },

  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});