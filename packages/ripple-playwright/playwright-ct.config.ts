import { defineConfig, devices } from '@playwright/test'

const previewUrl = 'http://127.0.0.1:3101/playwright/index.html'

export default defineConfig({
  testDir: './specs',
  /* The base directory, relative to the config file, for snapshot files created with toMatchSnapshot and toHaveScreenshot. */
  snapshotDir: './__snapshots__',
  /* Maximum time one test can run for. */
  timeout: 10 * 1000,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    ...devices['Desktop Chrome'],
    baseURL: previewUrl,
    serviceWorkers: 'block',
    reuseContext: true,
    trace: 'on-first-retry'
  },
  webServer: {
    command: 'vite --config vite.config.ts',
    url: previewUrl,
    reuseExistingServer: false
  }
})
