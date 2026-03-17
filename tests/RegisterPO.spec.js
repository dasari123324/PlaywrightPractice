import {test,expect} from '@playwright/test';
import {LoginPage}  from './PageObject/LoginPage';
import {DashboardPage}  from './PageObject/DashboardPage';
import {CartPage}  from './PageObject/CartPage';
import {CheckoutPage}  from './PageObject/CheckoutPage';
import {ConfirmationPage}  from'./PageObject/ConfirmationPage';
import {MyOrdersPage}  from'./PageObject/MyOrdersPage';

test("Registering a user", async({browser})=>{

const context=await browser.newContext();
const page=await context.newPage();
const email = 'dasarisantosh07@gmail.com';
const password = 'Qwerty@123';
const ProductName = 'IPHONE 13 PRO';

const loginpage = new LoginPage(page);
await loginpage.goto();
await loginpage.LoginAction(email,password);

const dashboardpage = new DashboardPage(page);
await dashboardpage.searchProductName(ProductName);
await dashboardpage.navigateToCart();

const cartpage = new CartPage(page)
await cartpage.navigateToCheckout();

const checkoutpage = new CheckoutPage(page);
await checkoutpage.checkoutpageactions('Ind',' India');

const confirmationpage = new ConfirmationPage(page);
const orderId = await confirmationpage.confirmationmessagewindow();
await confirmationpage.myordersnavigation();

const myorderspage = new MyOrdersPage(page);
await myorderspage.orderlistcontent(orderId);

await page.locator('.tagline').waitFor();
const orderiddetails=await page.locator('.col-text').textContent();
await expect(orderId.includes(orderiddetails)).toBeTruthy();


});