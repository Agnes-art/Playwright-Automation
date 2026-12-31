const { Given, When, Then, After } = require('@cucumber/cucumber');
const POManager = require('../../pageObject/POManager');
const playwright = require('@playwright/test');
const {expect} = require('@playwright/test');

Given('a login to Ecommerce2 application with {string} and {string}', { timeout: 30 * 1000 }, async function (username, password) {
const userName = this.page.locator("[name='username']")
const signIn = this.page.locator("[type='submit']")
const password2= this.page.locator('#password')

await this.page.goto("https://rahulshettyacademy.com/loginpagePractice/");
console.log(await this.page.title());
await userName.fill(username);
await password2.fill(password);
await signIn.click();
});


Then('Verify error message is displayed', { timeout: 30 * 1000 }, async function () {
 console.log(await this.page.locator("[style*='block']").textContent()); 
 await expect (this.page.locator("[style*='block']")).toContainText('Incorrect');
});



