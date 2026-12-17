import{test, expect} from '@playwright/test';
//test.describe.configure({mode:'parallel'});

test('@Web Popup validation', async({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice');
   // await page.goto('google.com');
    //await page.goBack();
   // await page.goForward();

await expect(page.locator('#displayed-text')).toBeVisible();
await page.locator('#hide-textbox').click();

await expect(page.locator('#displayed-text')).toBeHidden();

//Handling Java popup(dialog)
page.on('dialog', dialog => dialog.accept());
await page.locator('#confirmbtn').click();
//hover method
await page.locator('#mousehover').hover();

//handling iframes
const framePage = page.frameLocator('#courses-iframe');
await framePage.locator("li a[href*='lifetime-access']:visible").click();
const textCheck = await framePage.locator(".text h2").textContent();
console.log(textCheck.split(" ")[1]);
});

test('Page & locator Screenshot', async ({page})=>{
 await page.goto('https://rahulshettyacademy.com/AutomationPractice')

await expect(page.locator('#displayed-text')).toBeVisible();
await page.locator('#displayed-text').screenshot({path: 'partialScreenshot.png'});
await page.locator('#hide-textbox').click();
await page.screenshot({path: 'screenshot.png'});
await expect(page.locator('#displayed-text')).toBeHidden();
});

test('visual comparison', async ({page})=>{
await page.goto('https://google.com/');
expect(await page.screenshot()).toMatchSnapshot('landing.png');

});