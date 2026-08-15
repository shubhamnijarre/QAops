// const {LoginPage} = require('./LoginPage');
// const {DashboardPage} = require('./DashboardPage');
// const {OrdersHistoryPage} = require('./OrdersHistoryPage');
// const {OrdersReviewPage} = require('./OrdersReviewPage');
// const {CartPage} = require('./CartPage');
import {LoginPage} from './LoginPage'
import {CartPage} from './CartPage'
import {Page} from '@playwright/test'
import {DashboardPage} from './DashboardPage'
import {OrdersHistoryPage} from './OrdersHistoryPage'
import {OrdersReviewPage} from './OrdersReviewPage'

export class POManager
{
    loginPage:LoginPage
    page:Page
    cartPage:CartPage
    dashboard:DashboardPage
    ordersHistoryPage:OrdersHistoryPage
    ordersReviewPage:OrdersReviewPage
constructor(page:Page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboard = new DashboardPage(this.page);
    this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    this.ordersReviewPage = new OrdersReviewPage(this.page);
    this.cartPage = new CartPage(this.page);


}

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboard;
}
getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}
}
// module.exports = POManager;