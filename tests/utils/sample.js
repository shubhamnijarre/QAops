// my-fixtures.js
const base = require('@playwright/test');
// Extend the base test with a custom fixture
const test = base.test.extend({
  // Define a custom 'authenticatedPage' fixture
  authenticatedPage: async ({ page }, use) => {
    page.
    // --- SETUP PHASE ---
    console.log('Logging in and preparing the session...');
    await page.goto('https://example.com');
    await page.locator('#username').fill('test_user');
    await page.locator('#password').fill('password123');
    await page.locator('#login-button').click();
    
    // Pass the prepared resource to the test
    await use(page);

    // --- TEARDOWN PHASE ---
    console.log('Cleaning up session/logging out...');
    await page.goto('https://example.com');
  }
});

module.exports = { test, expect: base.expect };
