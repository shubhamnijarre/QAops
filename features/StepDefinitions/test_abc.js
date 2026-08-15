const { Given, When, Then } = require('@cucumber/cucumber');
const {test,expect,playwright,chromium}=require('@playwright/test')
const  POManager =require('../../pageobjects/POManager')


Given('a login to Ecommerce application with {string} and {string}',{timeout: 60000} ,async function (email, password) {
  // TODO: implement login with Playwright or your test helper
  console.log(`Login with ${email} and ${password}`)
//   const browser = await chromium.launch({headless:false});
//   const context = await browser.newContext();
//   const page = await context.newPage();
  this.poManager = new POManager(this.page);
    
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(email, password);
});

When('Add {string} to Cart', async function (product) {
  // TODO: implement add-to-cart action
  console.log(`Add ${product} to Cart`);
  const dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(product);
    
    await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (product) {
  // TODO: verify cart contents
  console.log(`Verify ${product} is displayed in the Cart`);
});

When('Enter valid details and Place the Order', async function () {
  // TODO: implement checkout / order placement
  console.log('Enter valid details and place the order');
});

Then('Verify {string} is present in the Order History', async function (product) {
  // TODO: verify order history
  console.log(`Verify ${product} is present in the Order History`);
});
