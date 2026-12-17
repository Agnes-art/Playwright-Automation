const{test, expect, request} = require('@playwright/test');
const loginPayload = {userEmail: "onyejegodwin@gmail.com", userPassword: "Password@123"}
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll(async()=>{
  const apiContext =  await request.newContext();
  const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
data: loginPayload
  }
)
expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
 token= loginResponseJson.token;
console.log(token)


//create order API
 const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
  data: orderPayload,
  
headers:{
    'Authorization': token,
     'Content-Type': 'application/json'
},
}

)
  const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});



test(' @API place an order', async ({page})=>


 {
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, token );


    
    // to set the token so we can bypass login
    
    const email = '';
    const productName = 'ZARA COAT 3'
await page.goto("https://rahulshettyacademy.com/client/");

     await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();


})
   


