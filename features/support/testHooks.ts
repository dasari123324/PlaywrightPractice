import { Before,After,BeforeAll,BeforeStep,AfterAll,AfterStep } from "@cucumber/cucumber";
import playwright from 'playwright';

Before(async function()
{
    const browser = await playwright.chromium.launch({headless: false})
    const context = browser.newContext();
    const page = (await context).newPage();
});

After(async function(scenario)
{
    if(scenario.result?.status === "FAILED")
    {
        const screenshot = await this.page.screenshot();
    }
});

