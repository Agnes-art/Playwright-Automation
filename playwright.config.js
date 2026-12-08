// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  timeout: 60*1000,
  expect :{
    timeout : 12000,
  },


  
 reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
   browserName: 'chromium',
   headless: false,
  actionTimeout: 10 * 1000,
  navigationTimeout: 30*1000,
  screenshot: 'on',
  trace: 'on'
  //trace: 'retain-on-failure'- if you want traces for failed test only
},

});

module.exports = config