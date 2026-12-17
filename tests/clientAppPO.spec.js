const {test,expect} = require('@playwright/test');
const POManager = require('../pageObject/POManager');
const {customtest}= require('../utils/test-base')
//json>string>js object
const dataset = JSON.parse (JSON.stringify(require('../utils/placeorderTestData.json')))

for(const data of dataset)
{

test(`@Web Client App Login for ${data.productName}`, async ({page})=>

{
   const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
   const dashboardPage = poManager.getDashboardPage();
  const checkoutPage = poManager.getCheckoutPage();
  const orderPage = poManager.getOrderPage();
  await loginPage.goTo();
await loginPage.validLogin(data.username,data.password);
await dashboardPage.searchProductAddToCart(data.productName);
await dashboardPage.navigateToCart();


await checkoutPage.ConfirmProducts(data.productName);
const orderId = await checkoutPage.fillForm(data.username);

  await orderPage.openOrderDetails(orderId)

})
   
}



customtest('Client App Login for', async ({page,testDataForOrder})=>

{
   const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
   const dashboardPage = poManager.getDashboardPage();
  const checkoutPage = poManager.getCheckoutPage();
  const orderPage = poManager.getOrderPage();
  await loginPage.goTo();
await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
await dashboardPage.navigateToCart();


})
