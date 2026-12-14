const base = require('@playwright/test');

exports.customtest =base.test.extend(
    {
        testDataForOrder: {
     username  : "onyejegodwin@gmail.com",
      productName : "ZARA COAT 3",
    password :"Password@123"
        }
})