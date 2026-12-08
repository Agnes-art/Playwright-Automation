import {test, expect} from '@playwright/test' ;


test.only('special locators', async ({page})=>

{
    page.setDefaultTimeout(9000)
    const password = 'onyeje123'
    const slowExpect = expect.configure({timeout: 9000})//-To configure assertion timeout at step level
await page.goto('https://rahulshettyacademy.com/angularpractice/');
await page.getByLabel('Check me out if you Love IceCreams!').click();
await page.getByPlaceholder('password').fill(password);
await page.getByLabel('Employed').check();
await page.getByLabel('Gender').selectOption('Male');
await page.getByRole("button",{name: 'Submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

// Playwright default timeout for expect assertion is 5secs
//if you observe that your loactor may take more than 5secs you can add your own timeout eg await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10_000})- This is for step level
 await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible()
 await page.getByRole("link",{name: "Shop"}).click({timeout: 15000});
 await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
})