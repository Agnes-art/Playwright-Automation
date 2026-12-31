
Feature: Ecommerce order
@regression 
  Scenario: Place an order
    Given I login to Ecommerce application with "onyejegodwin@gmail.com" and "Password@123"
    When I add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Valid details are entered and order placed
    Then Verify order is present in the order history