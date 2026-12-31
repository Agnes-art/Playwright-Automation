const {test} = require('@playwright/test');
const {expect} = require('@playwright/test');

test('Browser context', async ({browser})=>
    {
const context = await browser.newContext();// to open a new instance
const page = await context.newPage(); // to open a new page
//if you want to skip line 5 & 6, you can skip and add page in line 5
const userName = page.locator("[name='username']")
const signIn = page.locator("[type='submit']")
const password= page.locator('#password')
await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
console.log(await page.title());
await userName.fill("rahulshetty");
await password.fill("Learning@830$3mK2");
await signIn.click();
console.log(await page.locator("[style*='block']").textContent()); //textContext is used to grab the context of a text
await expect (page.locator("[style*='block']")).toContainText('Incorrect');
await userName.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await signIn.click();
//console.log (await page.locator('.card-body a').first().textContent());
// console.log(await page.locator('.card-body a').nth(1).textContent());
console.log (await cardTitle.first().textContent());
console.log (await cardTitle.nth(1).textContent());
const allTitles = await cardTitle.allTextContent();
});

//fixtures are global variables which are available across your project fixtures are page, browser
//context- to open a new browser (instance) that do not carry properties of previous browser


test('@Web UI dropdown', async ({page})=>
    {
        const userName = page.locator("[name='username']")
const signIn = page.locator("[type='submit']")
const password= page.locator('#password')
const documentLink = page.locator("[href*='documents-request']");
const careerAccelerator = page.locator("[href*='qa-career-accelerator-job-ready']");
await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
await userName.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
const dropdown = page.locator('select.form-control')
await dropdown.selectOption("consult");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();  
console.log(await page.locator(".radiotextsty").last().isChecked());
 await expect (page.locator(".radiotextsty").last()).toBeChecked();
 await page.locator('#terms').click();
 await expect (page.locator('#terms')).toBeChecked();
  await page.locator('#terms').uncheck();
 expect (await page.locator('#terms').isChecked()).toBeFalsy();
 await expect(documentLink).toHaveAttribute('class','blinkingText');
  await expect(careerAccelerator).toHaveAttribute('class','blinkingText');
await signIn.click();
//await page.pause();
}
)

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })





