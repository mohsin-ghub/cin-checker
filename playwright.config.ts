import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.e2e.ts',
  workers: 2,
  reporter: 'list',
  use: { baseURL, reducedMotion: 'reduce' },
  webServer: {
    command: 'npm exec -- vite preview --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', testMatch: 'checker.e2e.ts', use: { browserName: 'firefox' } },
    { name: 'webkit', testMatch: 'checker.e2e.ts', use: { browserName: 'webkit' } },
  ],
})
