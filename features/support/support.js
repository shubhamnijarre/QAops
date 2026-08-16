const {Before,After,BeforeStep, BeforeAll, AfterStep,Status}=require('@cucumber/cucumber')
const {chromium}=require('@playwright/test')



Before(async function() {
    // Setup code here
     const browser = await chromium.launch({headless:false});
     const context = await browser.newContext();
     this.page = await context.newPage();
});
// BeforeAll(async function() {
//     // Code to run before each step
//   const browser = await chromium.launch({headless:false});
//      const context = await browser.newContext();
//      this.page = await context.newPage();
// });
AfterStep(async function({result}) {
    // Code to run after each step
    if (result.status===Status.FAILED) {
        await this.page.screenshot({path: 'failed-step.png'});
    }
});
//dadad
After(async function() {
    // Teardown code here
    console.log("Teardown completed");
});