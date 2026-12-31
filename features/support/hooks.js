const playwright = require('@playwright/test');
const POManager = require('../../pageObject/POManager');
const {Before, AfterStep, After, Status} = require('@cucumber/cucumber')

Before( async function () {
  this.browser = await playwright.chromium.launch({headless: false});
  const context = await this.browser.newContext();
  this.page = await context.newPage();
  this.poManager = new POManager(this.page);
});


AfterStep(async function ({result}) {
  if(result.status === Status.FAILED){
    await this.page.screenshot({path:'screenshot1.png'})
  }
});  

After(async function () {
  await this.browser?.close();
});