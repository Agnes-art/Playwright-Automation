//const LoginPage = require('./loginPage');
import {LoginPage} from './loginPage';
import {DashboardPage} from './dashboardPage';
import {CheckoutPage} from './checkoutPage';
import {OrderPage} from './orderPage';
import { Page } from '@playwright/test';
//const DashboardPage = require('./dashboardPage');
//const CheckoutPage = require('./checkoutPage');
//const OrderPage = require('./orderPage');
 
export class POManager 
{
    page:Page;
    loginPage: LoginPage; 
    dashboardPage:DashboardPage;
    checkoutPage:CheckoutPage;
    orderPage:OrderPage

  constructor(page:Page)
   {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.orderPage = new OrderPage(page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }

  getCheckoutPage() {
    return this.checkoutPage;
  }

  getOrderPage() {
    return this.orderPage;
  }
}

//module.exports = POManager;