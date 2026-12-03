const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
workers: 2,
retries: 1,

use: {
    baseURL: 'https://practicesoftwaretesting.com/',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], 
      },
    },
  ],
});
