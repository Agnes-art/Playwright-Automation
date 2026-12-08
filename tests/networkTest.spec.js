const { customtest } = require('../utils/fixtures.js');
const fakePayLoadOrders = { data: [], message: "No Orders" };

customtest('Network Intersect call', async({authenticatedPage}) =>{

authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",

    async route =>{
        const response = await route.fetch(); // to fetch the API response 
        await route.fulfill({response, json:fakePayLoadOrders});// to inject your own response and send to the browser
    }
);
 await authenticatedPage.locator("button[routerlink*='myorders']").click();
 
await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
      console.log(await authenticatedPage.locator(".mt-4").textContent());


}
)