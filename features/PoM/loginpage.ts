import { Locator, Page } from "@playwright/test";

export class loginPage
{
    readonly page: Page;
    readonly Username: Locator;
    readonly Password: Locator;
    readonly LoginCTA: Locator;
    readonly DashboardTitle: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.Username = page.getByPlaceholder("email@example.com");
        this.Password = page.locator("#userPassword");
        this.LoginCTA = page.locator("#login")
        this.DashboardTitle = page.locator('div.left.mt-1')
    }

    async goto() : Promise<void> 
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async enterDetails(Username:string, Password:string): Promise<void>
    {
        await this.Username.fill(Username);
        await this.Password.fill(Password);
    }

    async clickLogin():Promise<void>
    {
        await this.LoginCTA.click();
    }

    async checkDashboard(): Promise<string>
    {
        const Text = await this.DashboardTitle.textContent();
        return Text! ;
    }
}