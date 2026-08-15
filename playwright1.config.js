// @ts-check
const { devices } = require('@playwright/test');
const { worker, workers } = require('node:cluster');
const { Script } = require('node:vm');

const config = {
  testDir: './tests',
  workers:3,
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  //  Script:
  //  {

  //  }
  projects: [
    {
      name:'chrome',
  use: {

    browserName : 'chromium',
    headless : false,
    viewport : {width: 720, height: 720},
    screenshot : 'on',
    trace : 'on',//off,on,


    },
  },
  {
    name:'webkitprofile',
use: {

  browserName : 'webkit',
  headless : false,
  screenshot : 'on',
  trace : 'on',//off,on
  ...devices['BlackBerry Z30']
  },
}
]


};

module.exports = config;
