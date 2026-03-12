import { test, expect } from "@playwright/test"
import { LoginPage } from "./PageObject/AssignmentLogin";
import { login } from "./Utils/AssignmentLogin";

test.beforeEach(async({page})=>{ // logging in using a page object model
    const loginPage = new LoginPage(page);
    loginPage.goTo();
    loginPage.loginAction(email,password);
});

test("Assignment 1", async ({page})=>{

    let allCards,eventTitle,MyCard,seatsBeforeBooking;
    let BookingReference,BookingReferenceNumber,bookingCards,MyBookingCard,seatsAfterBooking;

    // await test.step("Logging in", async()=>{
    //     // await page.goto("https://eventhub.rahulshettyacademy.com");
    //     // await page.getByPlaceholder("you@email.com").fill("dasarisantosh07@gmail.com");
    //     // await page.getByLabel("password").fill("Saibalaji@9");
    //     // await page.locator("#login-btn").click();
    //     // await expect(page.locator("a[href='/events']").filter({hasText:"Browse Events →"})).toBeVisible();


    // });
    await test.step("Create a New Event", async()=>{
        await page.getByRole('button',{name:"Admin"}).click();
        await expect(page.locator("div .animate-fade-in")).toBeVisible();
        await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
        await expect(page.url()).toContain('admin/events')
        await expect(page.getByText("+ New Event")).toBeVisible();
        const EventTitle = toString(Math.random()*1000);
        const DescriptionText = toString(Date.now());
        await page.locator("#event-title-input").fill(EventTitle);
        await page.getByPlaceholder("Describe the event…").fill(DescriptionText);
        await page.locator("#category").selectOption("Sports");
        await page.getByLabel('city').fill("Hyderabad");
        await page.locator("#venue").fill("Novotel COnvention Center");
        await page.getByRole('textbox', { name: 'Event Date & Time*' }).click();
        await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('202712-12-25T12:12');
        await page.locator("input[id='price-($)']").fill('20');
        await page.locator('#total-seats').fill('500');
        await page.locator('#add-event-btn').click(); // The CTA is not fiunctional here, so ignore this step when running
    });

    await test.step("Find the event card and capture seats",async()=>{
        await page.getByTestId('nav-events').click();
        await expect(page.url()).toContain('/events');
        allCards = page.getByTestId('event-card');
        await allCards.first().waitFor();
        eventTitle = "Hollywood Monsoon Night — Los Angeles"
        MyCard = allCards.filter({hasText:eventTitle});
        expect(MyCard).toBeVisible({timeout:5*1000});
        //seatsBeforeBooking = parseInt((await MyCard.getByText('seats available').innerText()).match(/\d+/)[0],10);
        seatsBeforeBooking = parseInt(await MyCard.getByText('seat').first().innerText());
    });

    await test.step("Start Booking",async ()=>{
        await page.getByTestId('event-card').filter({hasText:"Hollywood Monsoon Night — Los Angeles"}).getByTestId('book-now-btn').click();
    });

    await test.step("Fill Booking Form",async()=>{
        await expect(page.locator('#ticket-count')).toContainText("1");
        await page.getByLabel('Full Name*').fill("Dasari Santosh");
        await page.locator('#customer-email').fill('dasarisantosh07@gmail.com');
        await page.getByLabel('Phone Number*').fill("+919949457672")
        await page.getByRole('button', { name: 'Confirm Booking' }).click();
    });

    await test.step("Verify Booking Confirmation",async()=>{
        BookingReference = page.locator(".booking-ref");
        expect(BookingReference).toBeVisible();
        BookingReferenceNumber = (await page.locator(".booking-ref").innerText()).trim();
        console.log(BookingReferenceNumber);
    });

    await test.step("Verify in My Bookings", async()=>{
        await page.getByTestId("nav-bookings").click();
        await expect(page.url()).toContain('/bookings');
        bookingCards = page.getByTestId('booking-card');
        await bookingCards.first().waitFor();
        MyBookingCard = bookingCards.filter({hasText:BookingReferenceNumber});
        await expect(MyBookingCard).toBeVisible();
        await expect(MyBookingCard).toContainText(eventTitle);
    });

    await test.step("Verify seat reduction",async()=>{
        await page.getByTestId('nav-events').click();
        await expect(page.url()).toContain('/events');
        await allCards.first().waitFor();
        expect(MyCard).toBeVisible({timeout:5*1000});
        //seatsAfterBooking = parseInt((await MyCard.getByText('seats available').innerText()).match(/\d+/)[0],10);
        seatsAfterBooking = parseInt(await MyCard.getByText('seat').first().innerText());
        await expect.soft(seatsAfterBooking).toBe(seatsBeforeBooking-1);
        console.log(seatsAfterBooking, seatsBeforeBooking)
    });
});