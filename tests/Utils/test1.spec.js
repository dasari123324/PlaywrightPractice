import{test,expect} from "@playwright/test"

test("Sample Test",async({page})=>{

    await page.goto("https://selectorshub.com/iframe-in-shadow-dom/");
    const [newPage] = await Promise.all([page.waitForEvent('popup'),page.locator(".learningHub ").click()]);
    const pop = newPage.locator('yt-confirm-dialog-renderer.style-scope.ytd-popup-container');
    await expect(pop).toBeVisible();

    const frame = page.frameLocator("#pact1");
    await frame.locator("#jex").fill("Santosh");
    const text =  frame.locator(':text-is("Heaven Is Here")')
    expect(text).toBeVisible();
    const text1 =  page.locator(':text-is("Heaven Is Here")')
    expect.soft(text1).toBeVisible();  
    console.log("All is good")
    await page.pause();








});