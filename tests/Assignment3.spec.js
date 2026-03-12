import {test,expect} from "@playwright/test"
import { login } from "./Utils/AssignmentLogin";

test("Assignment 3 - Group ticket booking is NOT eligible for refund",async( {page})=>{

    let allCards,eventTitle,MyCard,BookingReference,BookingReferenceNumber,bookingCards,MyBookingCard;

    await test.step("Calling Login helper function for loggin in",async()=>{
        await login(page);
    });

    await test.step("Book first event with 1 ticket (default)", async()=>{
        await page.getByTestId('nav-events').click();
        await expect(page.url()).toContain('/events');
        allCards = page.getByTestId('event-card');
        await allCards.first().waitFor();
        eventTitle = "Hollywood Monsoon Night — Los Angeles"
        MyCard = allCards.filter({hasText:eventTitle});
        expect(MyCard).toBeVisible({timeout:5*1000});
        await MyCard.getByTestId('book-now-btn').click();
        await expect(page.locator('#ticket-count')).toContainText("1");
        await page.getByRole('button', { name: '+' }).dblclick();
        await page.getByLabel('Full Name*').fill("Dasari Santosh");
        await page.locator('#customer-email').fill('dasarisantosh07@gmail.com');
        await page.getByLabel('Phone Number*').fill("+919949457672")
        await page.getByRole('button', { name: 'Confirm Booking' }).click();
        BookingReference = page.locator(".booking-ref");
        await expect(BookingReference).toBeVisible();
        BookingReferenceNumber = (await page.locator(".booking-ref").innerText()).trim();
        console.log(BookingReferenceNumber);
    });

    await test.step("Navigate to booking detail", async()=>{
        await page.getByTestId("nav-bookings").click();
        await expect(page.url()).toContain('/bookings');
        bookingCards = page.getByTestId('booking-card');
        await bookingCards.first().waitFor();
        MyBookingCard = bookingCards.filter({hasText:BookingReferenceNumber});
        await expect(MyBookingCard).toBeVisible();
        await expect(MyBookingCard).toContainText(eventTitle);
        await MyBookingCard.getByRole('button', { name: 'View Details' }).click();
        await expect(page.getByText('Booking Information')).toContainText("Booking Information");
    });

    await test.step("Validate booking ref", async()=>{
        const bookingRef = await page.locator('.font-mono.font-bold').innerText();
        console.log(bookingRef);
        await expect.soft(bookingRef).toBe(BookingReferenceNumber);
        await expect.soft(bookingRef === BookingReferenceNumber).toBeTruthy();
    });

    await test.step("Check refund eligibility", async()=>{
        await page.getByTestId("check-refund-btn").click();
        const loadingSpinner = page.getByRole('status', { name: 'Loading' });
        await expect(loadingSpinner).toBeVisible();
        await page.waitForTimeout(7000);
        await expect(loadingSpinner).not.toBeVisible();
        // or - instead of the above 2 lines we can have the below
        await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
        await expect(page.locator('#refund-result span')).toContainText('Not eligible for refund. Group bookings (3 tickets) are non-refundable.');
    });

});