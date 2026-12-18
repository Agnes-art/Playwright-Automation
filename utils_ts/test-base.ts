
import{test as baseTest} from '@playwright/test';
interface  TestDataForOrder{
    username  : string;
      productName : string;
    password :string;
};

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
        testDataForOrder:  {
     username  : "onyejegodwin@gmail.com",
      productName : "ZARA COAT 3",
    password :"Password@123"
        }
}
)