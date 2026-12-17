//Three ways to skip repeated setup
//1.Storage state-save auth token/session to a json file, reuse across tes runs
//2. Script Injection-Call login API, inject token into the browser via addInit Script
//3. Custom Fixtures- Encapsulate login + setup/teardown in a reusable test.extend fixture
//Fixture- is a reusable unit of setup and teardown code that Playwright injects into a test by atching parameter names- runbefore the test,
//hands off a ready-to-use object via use(), then cleans up automatically after.


//Login UI  -> .json
 
//test browser-> .json , cart-,order, orderdetails,orderhistory
const { test, expect } = require('@playwright/test');
let webContext;
 
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
 
 
 
 
})
 
test('@API Client App login', async () => {
    
    const email = "rahulshettyw@gmail.com";
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
 
 
});