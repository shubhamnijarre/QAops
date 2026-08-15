# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppPO.spec.js >> Client App login
- Location: tests\ClientAppPO.spec.js:5:2

# Error details

```
TypeError: POManager is not a constructor
```

# Test source

```ts
  1  |  const {test, expect} = require('@playwright/test');
  2  |  const {POManager} = require('../pageobjects/POManager');
  3  | 
  4  | 
  5  |  test('Client App login', async ({page})=>
  6  |  {
> 7  |    const poManager = new POManager(page);
     |                      ^ TypeError: POManager is not a constructor
  8  |     //js file- Login js, DashboardPage
  9  |      const username = "anshika@gmail.com";
  10 |      const password = "Iamking@000"
  11 |      const productName = 'Zara Coat 4';
  12 |      const products = page.locator(".card-body");
  13 |      const loginPage = poManager.getLoginPage();
  14 |      await loginPage.goTo();
  15 |      await loginPage.validLogin(username,password);
  16 |      const dashboardPage = poManager.getDashboardPage();
  17 |      await dashboardPage.searchProductAddCart(productName);
  18 |      await dashboardPage.navigateToCart();
  19 | 
  20 |     const cartPage = poManager.getCartPage();
  21 |     await cartPage.VerifyProductIsDisplayed(productName);
  22 |     await cartPage.Checkout();
  23 | 
  24 |     const ordersReviewPage = poManager.getOrdersReviewPage();
  25 |     await ordersReviewPage.searchCountryAndSelect("ind","India");
  26 |     const orderId = await ordersReviewPage.SubmitAndGetOrderId();
  27 |    console.log(orderId);
  28 |    await dashboardPage.navigateToOrders();
  29 |    const ordersHistoryPage = poManager.getOrdersHistoryPage();
  30 |    await ordersHistoryPage.searchOrderAndSelect(orderId);
  31 |    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | 
  41 | 
  42 | 
  43 | 
  44 | 
  45 | 
  46 |   
  47 | 
  48 | 
  49 |     
  50 | 
  51 | 
  52 |     //Zara Coat 4
  53 | 
  54 | 
  55 | 
  56 | 
  57 | 
  58 |     
  59 | 
  60 | 
  61 | 
  62 | 
  63 | 
  64 | 
  65 | 
  66 | 
  67 | 
  68 |  });
  69 |  
  70 | 
  71 |  
  72 | 
  73 | 
  74 | 
  75 |  
  76 | 
  77 | 
```