const LoginPage = require('./loginPage');
const DashboardPage = require('./dashboardPage');
const CheckoutPage = require('./checkoutPage');
const OrderPage = require('./orderPage');

class POManager {
  constructor(page) {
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

module.exports = POManager;