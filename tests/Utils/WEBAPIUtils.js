export class WebAPIUtils
{
    constructor(apiContext,LoginPayload)
    {
        this.apiContext = apiContext;
        this.LoginPayload = LoginPayload;
    }
    async getToken()
    {
        const LoginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
                {
                    data:this.LoginPayload
                }
            )
        
            const LoginResponseJson = await LoginResponse.json();
            const token = LoginResponseJson.token;
        
            // expect(LoginResponse.status()).toBe(200);
            // expect(LoginResponse.ok()).toBeTruthy();
            console.log(token);
            return token;
    }

    async createOrder(OrderPaylod)
    {
        let response = { };
        response.token = await this.getToken();
        const OrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:OrderPaylod,
                headers:
                {
                    "authorization": response.token,
                    "content-type": "application/json"
                }
            }
        )
    
        const OrderResponseJson = await OrderResponse.json();
        const OrderId = OrderResponseJson.orders[0];
        response.OrderId = OrderId;
        console.log(OrderId);
        return response;
    }
}