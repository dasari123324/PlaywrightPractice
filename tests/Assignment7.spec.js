import {test,expect,request} from "@playwright/test";
import { login } from "./Utils/AssignmentLogin";


test("Cross User Booking Access Denied",async({page,request})=>{

    let BaseURL = "https://api.eventhub.rahulshettyacademy.com";

    let randomEmail = `test${Math.floor(Math.random()*1000)}@yahoo.com`
    let RegisterPayload = {"email": randomEmail,"password": "secret123"};
    let token,eventId,yahooBookingId;
    
    await test.step("Registering a User",async()=>{
        const response = await request.post(`${BaseURL}/api/auth/register`,
            {
                data: RegisterPayload
            })
        expect(response.ok()).toBeTruthy();
        const responseJson = await response.json(); 
        token = responseJson.token;
        console.log(`Token: ${token}`)
    });

    await test.step("Logging in via API",async()=>{
        const response = await request.post(`${BaseURL}/api/auth/login`,
            {
                data: RegisterPayload
            }
        )

        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        expect(responseJson.user.email).toBe(RegisterPayload.email)
    });

    await test.step("Fetch events via API to get a valid event ID",async()=>{
        const response = await request.get(`${BaseURL}/api/events`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json"
            }
    });
        const responseJson = await response.json();
        await expect(response.ok()).toBeTruthy();
        eventId = await responseJson.data[0].id;
        console.log(`eventId: ${eventId}`)
    });

    await test.step("Create a booking",async()=>{
        let BookingDetails = {
            "eventId": eventId,
            "customerName": "Priya Sharma",
            "customerEmail": RegisterPayload.email,
            "customerPhone": "+91-9876543210",
            "quantity": 2
          }
        const response = await request.post(`${BaseURL}/api/bookings`,
            {
                headers: 
                {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json"
                },
                data: BookingDetails
    });
        const responseJson = await response.json();
        expect(response.ok()).toBeTruthy();
        yahooBookingId = responseJson.data.id;
        console.log(`BookingId: ${yahooBookingId}`);
    });

    await test.step("Logging in via UI", async()=>{
        await login(page);

    });

    await test.step("Navigate to Yahoo's booking URL", async()=>{
        await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`);
        await page.waitForLoadState("networkidle");
        // instead of having two lines for this, we can write like below
        //await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' });
    });

    await test.step("Validate Access Denied", async()=>{
        await expect(page.getByRole('heading', { name: 'Access Denied' })).toBeVisible();
        await expect(page.getByText('You are not authorized to')).toBeVisible();
    });

    await test.step("Delete a Booking",async()=>{
        const response = await request.delete(`${BaseURL}/api/bookings/${yahooBookingId}`,
            {
                headers:{
                    Authorization:`Bearer ${token}`,
                    accept: "application/json"
                }
            })
        expect(response.ok()).toBeTruthy();
        const responsejson = await response.json();
        expect(responsejson.success).toBe(true);
        expect(responsejson.message).toBe("Booking cancelled")
        console.log(`Deletion MEssage: ${responsejson.message}`)
    });


});