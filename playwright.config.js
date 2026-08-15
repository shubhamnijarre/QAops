// @ts-check
const { devices } = require('@playwright/test');


const config = {
  testDir: './tests',
  testMatch: ['**/*.spec.js'],
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
 "scripts": {
 "regression": "npx playwright test --config=playwright1.config.js --project=chrome --headed"
},
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on',//off,on
    
    
    
  },


};

module.exports = {config};
