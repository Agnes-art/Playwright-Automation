Feature: Error validation
@validation
Scenario: Second order
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then Verify error message is displayed

Examples:
| username                    |password|
| rahulshetty                 |Learning@830$3mK2|