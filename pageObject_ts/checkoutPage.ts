//const { expect } = require('@playwright/test');
import{test,expect, Locator,Page} from '@playwright/test'

 export class CheckoutPage
{
   page:Page
   listItem:Locator;
   checkout: Locator;
   selectCountry : Locator;
   orderIdIdLabel : Locator;
   thankYou :Locator;
   submit:Locator;
   emailLabel: Locator;
   dropdown:Locator;

 constructor(page:Page)

 {
    this.page = page;
    this.listItem = page.locator('div li');
    this.checkout = page.locator("text=Checkout");
    this.selectCountry = page.locator("[placeholder*='Country']");
    this.orderIdIdLabel = page.locator(".em-spacer-1 .ng-star-inserted");
    this.thankYou = page.locator(".hero-primary");
    this.submit = page.locator(".action__submit");
    this.emailLabel = page.locator(".user__name [type= 'text']").first();
    this.dropdown = page.locator(".ta-results");
    
 }

async ConfirmProducts(productName:string)
{

 await expect(this.page.locator(`h3:has-text('${productName}')`)).toBeVisible();
    await this.checkout.click();
}



async fillForm(username:string)
{
 await this.selectCountry.pressSequentially("ind", { delay: 150 });
   await this.dropdown.waitFor();
   const optionsCount = await this.dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      let text :any;
      text = await this.dropdown.locator("button").nth(i).textContent();
      if (text.trim() === "India") {
   await this.dropdown.locator("button").nth(i).click();
   break;
         
      }
    }
      
   await expect(this.emailLabel).toHaveText(username);
   //await page.locator(".field [type= 'text']").last().fill(2345);
   await this.submit.click();
  await  expect(this.thankYou).toHaveText('Thankyou for the order.');
   const orderId = await this.orderIdIdLabel.textContent();
   console.log(orderId);
   return orderId;

}








}

//module.exports = CheckoutPage;