//const { expect } = require('@playwright/test');
import{test,expect, Locator,Page} from '@playwright/test'

export class OrderPage
{
page:Page
order:Locator;
waitForPage : Locator;
rows: Locator;
orderDetails: Locator

    constructor(page:Page)
    {
       this.page = page;
       this.order = page.locator("button[routerlink*='myorders']");
       this.waitForPage = page.locator("tbody");
       this.rows= page.locator("tbody tr");
       this.orderDetails = page.locator(".col-text");

    }

  async openOrderDetails(orderId: string) {
    await this.order.click();
    await this.waitForPage.waitFor();

    const count = await this.rows.count();
    for (let i = 0; i < count; ++i) {
      const rowOrderId = (await this.rows.nth(i).locator("th").textContent())?.trim() ?? "";
      if (rowOrderId && orderId.includes(rowOrderId)) {
        await this.rows.nth(i).locator("button").first().click();
        break;
      }
    }

    const orderIdDetails = (await this.orderDetails.first().textContent())?.trim() ?? "";
    expect(orderId.includes(orderIdDetails)).toBeTruthy();


}
}
//module.exports = OrderPage;

  
   
 
   
  
