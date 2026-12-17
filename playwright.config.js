// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */

// defineConfig is used to define the configuration for the playwright test. 
// export default defineConfig({

// We can initialize with const config = defineConfig({}) and then export it at the end of the file.
const config = {
  testDir: './tests',

  timeout:10000,   //applicable throught the test.   To override the test use test.settimeout(5000); 
    expect : { // expect is an assertion library provided by playwright/test. Wherever expect is used it will wait for the element to be visible or clickable for the given timeout.
    
        timeout: 1*1000  
      
    },
      
    reporter: 'html',  //This will generate the html report for the

   use: {
    browserName: 'chromium',  //This will run the test cases in chromium browser. We can also use firefox or webkit.
    headless: false,  //This will run the test cases in headless mode. We can also use true to run in headless mode.
    actionTimeout: 0,  // For action like click(), isVisible(), containsText() for these action timeout is set
  },

};

// We can also use module.exports = defineConfig({})/config to export the configuration.
module.exports = config;

