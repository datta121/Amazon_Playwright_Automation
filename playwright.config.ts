import { defineConfig } from '@playwright/test';
export default defineConfig({
 use: {
   headless: false,
   viewport: null,
   launchOptions: {
     slowMo: 100
   }
 }
});