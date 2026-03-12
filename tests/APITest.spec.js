import {test,expect,request} from '@playwright/test';

const LoginPayLoad = {userEmail: "dasarisantosh0760@gmail.com",userPassword: "Saibalaji@9"}
const OrderPayLoad = {orders: [{country: "India",productOrderedId: "69892c9cdc40b48f12c7d7e6"}]}

let token;

test("API Testing My Skills on Login",async()=> {

    const apiContext = await request.newContext();
    const LoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:LoginPayLoad
        }
    );
    const LoginResponseJson = await LoginResponse.json();
    expect(LoginResponse.status()).toBe(200);
    expect(LoginResponse.ok()).toBeTruthy();
    // console.log(LoginResponseJson.token);
    // console.log(LoginResponseJson.userId);
    // console.log(LoginResponseJson.message);
    expect(LoginResponseJson.message).toBe("Login Successfully");
    expect(typeof LoginResponseJson.userId).toBe("string");
    token = LoginResponseJson.token;
    console.log(token)

    await test.step("API Testing My Skills on Creating a order", async()=>{

        const CreateOrderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:OrderPayLoad,
                headers:
                {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        )
    
        const OrderResponseJson = await CreateOrderResponse.json();
        console.log(OrderResponseJson)
        expect.soft(CreateOrderResponse.status()).toBe(201);
        console.log(OrderResponseJson.orders[0]);
        console.log(OrderResponseJson.productOrderId[0]);
        console.log(OrderResponseJson.message);
        expect.soft(OrderResponseJson.message).toBe("Order Placed Successfully");
});







});