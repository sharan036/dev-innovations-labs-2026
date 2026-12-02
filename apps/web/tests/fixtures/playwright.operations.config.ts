import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir:'../visual',
  outputDir:process.env.PLAYWRIGHT_LAYOUT_OUTPUT_DIR ?? '../../test-results/operations-visual',
  fullyParallel:true,
  workers:2,
  use:{
    baseURL:'http://127.0.0.1:3111',
    browserName:'chromium',
    launchOptions:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:undefined,
    trace:'retain-on-failure',
  },
  webServer:{
    cwd:process.cwd(),
    command:'npm run dev -- --hostname 127.0.0.1 --port 3111',
    url:'http://127.0.0.1:3111/ui-fixture',
    timeout:120000,
    reuseExistingServer:false,
    env:{DIL_SUBMISSIONS_ENABLED:'false',DIL_SECURE_OPERATIONS_ENABLED:'false',DIL_CERTIFICATE_VERIFICATION_ENABLED:'false',ALLOW_INDEXING:'false'},
  },
});
