const { expect } = require('@playwright/test');


class OrderPage
{


    constructor(page)
    {
       this.page = page;
       this.order = page.locator("button[routerlink*='myorders']");
       this.waitForPage = page.locator("tbody");
       this.rows= page.locator("tbody tr");
       this.orderDetails = page.locator(".col-text");

    }

async openOrderDetails (orderId)
{
   await  this.order.click();
     await this.waitForPage.waitFor();

     for (let i = 0; i < await this.rows.count(); ++i) {
      const rowOrderId = await this.rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await this.rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = (await  this.orderDetails.textContent()).trim();
  this.orderDetails.textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();



}
}
module.exports = OrderPage;

  
   
 
   
  
