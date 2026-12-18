import { expect, type Locator, type Page } from '@playwright/test';


let message12: string = "Hello";
 console.log(message12)

let isActive12: boolean = true;
console.log(isActive12)


let age12:number = 26;

 let numberA: number[] = [1,2,3]
 console.log(numberA);

 function add2(a:number,b:number) :number
 {
    return a+b
 }

 add2(3,4)

  //object
 let user1 :{name:string, age:number, location:string} = {name:"bob", age:23, location: "Delhi"}
 user1.location= "canada"

 //classes
class checkoutPage
{
    page: Page;
    listItem:Locator;
    checkout:Locator;
    selectCountry: Locator;
    orderIdIdLabel: Locator;
    thankYou : Locator;
    submit: Locator;
    emailLabel: Locator;
    dropdown:Locator


    
 constructor(page:any)

 {
    this.page = page;
    this.listItem = page.locator('div li');
    this.checkout = page.locator("text=Checkout");
    this.selectCountry = page.locator("[placeholder*='Country']");
    this.orderIdIdLabel = page.locator(".em-spacer-1 .ng-star-inserted");
    this.thankYou = page.locator(".hero-primary");
    this.submit = page.locator(".action__submit");
    this.emailLabel = page.locator(".user__name [type= 'text']").first();
    this.dropdown = page.locator(".ta-results");
    
 }
}