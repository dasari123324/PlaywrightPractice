import {test,expect,request} from "@playwright/test"
import mockData from './api_Data.json' assert { type: 'json' };
import { login } from "./Utils/AssignmentLogin";

test("Banner IS visible when 6 events are returned",async({page})=>{

    await test.step("Set up the API mock",async()=>{
        await page.route("**/api/events**",
            async route=>
            {
                    const response = await page.request.fetch(route.request());
                    const body = JSON.stringify(mockData.SIX_EVENTS_RESPONSE);
                    await route.fulfill
                    (
                        {
                            response: response,
                            body: body
                        }
                    )
            }
            
            )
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
        expect(count).toBe(6)
    });

    await test.step("Verify banner is visible",async()=>{
        const bannerText = page.getByText('Your sandbox holds up to 9');
        await expect(bannerText).toBeVisible();
        await expect(bannerText).toContainText("9 bookings")
    });
});