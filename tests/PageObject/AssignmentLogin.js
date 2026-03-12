import { expect } from "@playwright/test";

export class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.email = this.page.getByPlaceholder("you@email.com");
        this.password = this.page.getByLabel("password");
        this.signIn = this.page.locator("#login-btn");
        this.browseEventsLink = this.page.locator("a[href='/events']").filter({hasText:"Browse Events →"});
    }

    async goTo()
    {
        await this.page.goto("https://eventhub.rahulshettyacademy.com");
    }

    async loginAction(email,password)
    {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signIn.click();
        await expect(this.browseEventsLink).toBeVisible();
    }
}