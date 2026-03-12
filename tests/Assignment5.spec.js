import {test,expect,request} from "@playwright/test"
import mockData from "../tests/api_Data.json" assert { type: 'json' };
import { login } from "./Utils/AssignmentLogin";

test("Banner is NOT visible when 4 events are returned",async({page})=>{

    await test.step("Mock Four Event API Data",async()=>{
        await page.route("**/api/events**",async route => {
                const response = await page.request.fetch(route.request());
                const data = JSON.stringify(mockData.FOUR_EVENTS_RESPONSE)
                await route.fulfill
                (
                    {
                        response: response,
                        body: data
                    }
                )         
            }
        )
// Or we can write as below as well 
        // await page.route('**/api/events**', async (route) => {
        //     await route.fulfill({
        //         status:      200,
        //         contentType: 'application/json',
        //         body:        JSON.stringify(mockData.SIX_EVENTS_RESPONSE),
        //     });

    });

    await test.step("Login and Navigate to Events Page",async()=>{
        await login(page);
        await page.getByTestId('nav-events').click();
        await expect(page.url()).toContain('/events');
    });

    await test.step("Verify cards loaded from mock",async()=>{
        let allCards = page.getByTestId('event-card');
        await allCards.first().waitFor();
        let count = await allCards.count();
        expect(count).toBe(4)
    });

    await test.step("Verify banner is visible",async()=>{
        const bannerText = page.getByText('Your sandbox holds up to 9');
        await expect(bannerText).not.toBeVisible();
    });
});