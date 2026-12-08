const { test, expect, request } = require('@playwright/test');
const loginPayload = { userEmail: "onyejegodwin@gmail.com", userPassword: "Password@123" };
let token; // <-- Declared in outer scope

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    { data: loginPayload }
  );
  expect(loginResponse.ok()).toBeTruthy();
  const loginResponseJson = await loginResponse.json();
  token = loginResponseJson.token; // <-- Assigned here (no 'const')
  console.log(token);
});