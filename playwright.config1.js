// @ts-check
//custom playwright configuration
import { defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
   retries: 1, //to retry failed test
   workers: 3,
  timeout: 60*1000,
  expect :{
    timeout : 12000,
  },
 

projects: [
    {
        name: 'safari',
       use: {
   browserName: 'webkit',
   headless: false,
  actionTimeout: 10 * 1000,
  navigationTimeout: 30*1000,
  screenshot: 'on',
  trace: 'on',
  ...devices['iPhone 11']
 //trace: 'retain-on-failure'- if you want traces for failed test only
}
},
{
    name: 'chrome',
    use: {
   browserName: 'chromium',
   headless: false,
  actionTimeout: 10 * 1000,
  navigationTimeout: 30*1000,
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on',
  ignoreHttpsErrors: true, //to ignore ssl certificate error and click on advance
  Permissions: ['geolocation'], // to give permission for location
  // ...devices['iPhone 11'], // to test on iphone 11 mode
  viewport: {width:720,height:720} // add this config if your web is supposed to be mobile friendly
  //trace: 'retain-on-failure'- if you want traces for failed test only
},
}



],
  
 reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
   });

module.exports = config