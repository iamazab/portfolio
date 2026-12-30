import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3147";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  retries: 0,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm start -- -H 127.0.0.1 -p 3147",
    url: baseURL,
    reuseExistingServer: false,
  },
});
