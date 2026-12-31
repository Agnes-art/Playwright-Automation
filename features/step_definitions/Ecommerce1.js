const { Given, When, Then, After } = require('@cucumber/cucumber');
const POManager = require('../../pageObject/POManager');
const playwright = require('@playwright/test');

Given('I login to Ecommerce application with {string} and {string}', { timeout: 30 * 1000 }, async function (username, password) {
  this.username = username;
  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
});

When('I add {string} to Cart', async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddToCart(productName);
});

Then('Verify {string} is displayed in the Cart', { timeout: 30 * 1000 }, async function (productName) {
  await this.dashboardPage.navigateToCart();
  this.checkoutPage = this.poManager.getCheckoutPage();
  await this.checkoutPage.ConfirmProducts(productName);
});

When('Valid details are entered and order placed', async function () {
  this.orderId = await this.checkoutPage.fillForm(this.username);
});

Then('Verify order is present in the order history', async function () {
  this.orderPage = this.poManager.getOrderPage();
  await this.orderPage.openOrderDetails(this.orderId);
});

