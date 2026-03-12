import {test,expect,request} from '@playwright/test';

let token,OrderId;
const LoginPayload = {userEmail: "dasarisantosh07@gmail.com", userPassword: "Qwerty@123"};
const OrderPaylod = {orders:[{country:"Cambodia",productOrderedId:"6960ea76c941646b7a8b3dd5"}]}

test.beforeAll("Web API Login Test using API", async()=>{
    
    const apiContext = await request.newContext();
    const LoginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:LoginPayload
        }
    )

    const LoginResponseJson = await LoginResponse.json();
    token = LoginResponseJson.token;

    expect(LoginResponse.status()).toBe(200);
    expect(LoginResponse.ok()).toBeTruthy();
    console.log(token);

    const OrderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data:OrderPaylod,
            headers:
            {
                "authorization": token,
                "content-type": "application/json"
            }
        }
    )

    const OrderResponseJson = await OrderResponse.json();
    OrderId = OrderResponseJson.orders[0];
    console.log(OrderId);
});

test("Injecting the token into the local storage and verifying the login", async({page})=>{

    page.addInitScript(value => 
        {
        window.localStorage.setItem("token",value); 
        }, 
        token );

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
            if(OrderId.includes(check))
            {
                await page.locator('.table .ng-star-inserted').nth(i).locator('.btn-primary').click();
                break;
            }
        }
        await page.locator('.tagline').waitFor();
        await page.pause();
        await expect(page.getByText('Thank you for Shopping With Us')).toBeVisible();
    });