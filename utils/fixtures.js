const base = require('@playwright/test');
//const {APiUtils} = require('./APiUtils.js');
const {request} = require('@playwright/test');
 
 
const loginPayload = {userEmail: "onyejegodwin@gmail.com", userPassword: "Password@123"}
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
 
exports.customtest = base.test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('onyejegodwin@gmail.com');
    await page.locator('#userPassword').fill('Password@123');
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
 
    await use(page);
    //tear down
    //close dbconnections
    await context.close();
  },
 
  createOrder : async({},use)=>
  {
     //Login API
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        })//200,201,
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
    
        //Create Order API
        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data : orderPayload,
            headers:{
                        'Authorization' :token,
                        'Content-Type'  : 'application/json'
                    },
        })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
 
        await use({token,orderId});
 
 
 
  },
 
  testDataForOrder : {
 
    productName : 'ADIDAS ORIGINAL',
    userEmail: 'onyejegodwin@gmail.com',
     userPassword: 'Password@123' 
 
  }
 
  
});