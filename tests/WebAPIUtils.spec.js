import {test,expect,request} from '@playwright/test';
import { WebAPIUtils } from './Utils/WEBAPIUtils';

let response;
const LoginPayload = {userEmail: "dasarisantosh07@gmail.com", userPassword: "Qwerty@123"};
const OrderPaylod = {orders:[{country:"Cambodia",productOrderedId:"6960ea76c941646b7a8b3dd5"}]}

test.beforeAll("Web API Login Test using API", async()=>{
    
    const apiContext = await request.newContext();
    const apiUtils = new WebAPIUtils(apiContext, LoginPayload);
    response = apiUtils.createOrder(OrderPaylod);

});

test("Injecting the token into the local storage and verifying the login", async({page})=>{

    page.addInitScript(value => 
        {
        window.localStorage.setItem("token",value); 
        }, 
        response.token );

    await page.goto('https://rahulshettyacademy.com/client/');
        console.log(await page.title());

        await page.locator(".card-body b").first().waitFor(); 
    
        console.log(await page.locator(".card-body b").first().textContent());
        await expect.soft(page.locator(".card-body b").first()).toContainText('IPHONE 13 PRO');
    
        await page.getByText('ORDERS').first().click();
        await page.locator('.table').waitFor();
        const orderscount=await page.locator('.table .ng-star-inserted').count();
    
        for(let i=0;i<orderscount;++i)
        {
            const check=await page.locator('.table .ng-star-inserted').nth(i).locator('th').textContent()
            await page.pause();
            if(response.OrderId.includes(check))
            {
                await page.locator('.table .ng-star-inserted').nth(i).locator('.btn-primary').click();
                break;
            }
        }
        await page.locator('.tagline').waitFor();
        await page.pause();
        await expect(page.getByText('Thank you for Shopping With Us')).toBeVisible();
    });