import {test,expect} from "@playwright/test";

const email = 'dasarisantosh07@gmail.com';
const password = "Saibalaji@9";

export async function login(page)

    {
        await page.goto("https://eventhub.rahulshettyacademy.com");
        await page.getByPlaceholder("you@email.com").fill(email);
        await page.getByLabel("password").fill(password);
        await page.locator("#login-btn").click();
        await expect(page.locator("a[href='/events']").filter({hasText:"Browse Events →"})).toBeVisible();
    }