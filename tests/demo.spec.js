// @ts-check
const { expect, test } = require('@playwright/test');
const { customtest } = require('./utils/test_base');
//  const { test } = require('./my-test');
 const POManager = require('../pageobjects/POManager');
 const dataset =  JSON.parse(JSON.stringify(require("./utils/Placeholdertest.json")));

 test.beforeAll( () => {
  console.log("i am the first");
  // mydata = await JSON.parse(JSON.stringify(require("./utils/data.json")));
  
console.log(dataset);
 });
 
 for (const data of dataset.Credentials) {
  
  test(`testing with ${data.username}`, async ({page})=> {
    const poManager = new POManager(page);
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();
  });
}

// @ts-ignore - customtest has extended fixtures (testdata, abc)
customtest(`Place the order with custom fixtures`, async ({page, testdata, abc})=> {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(testdata.username, testdata.password);
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.navigateToCart();

  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(testdata.productName);
  await cartPage.Checkout();
});


 

// const base = require('@playwright/test');

// exports.test = base.test.extend({
//   // Define an option and provide a default value.
//   // We can later override it in the config.
//   person: [{email : "anshika@gmail.com", password:"Iamking@000"},
//   {email : "rahulshetty@gmail.com", password:"Iamking@00"}],
// });



 

