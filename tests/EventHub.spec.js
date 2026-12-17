import { expect, test } from '@playwright/test';

    test("Event Hub", async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/login");

    await page.getByPlaceholder("you@email.com").fill("ichigo31@gmail.com");
    await page.getByRole("textbox", { name: 'password' }).fill("Ichigo#31");
    await page.getByRole("button", { name: 'Sign In' }).click();

    await expect(page.locator("a span:has-Text('Browse Events →')").isVisible());

    // await page.getByRole("button", { name: 'Admin' }).click();

    // await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();

    // // ================= Manage Events ================== //

    const eventTitle = 'Playwright Automation';
    // await page.getByPlaceholder("Event title").fill(eventTitle);

    // await page.getByLabel("Category").selectOption("Workshop");

    // await page.getByLabel("City").fill("Hyderabad");

    // await page.getByLabel("Venue").fill("Gate 12, G Block, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra 400098");

    // await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2026-12-30T23:52');

    // await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill("220");

    // await page.getByRole('spinbutton', { name: 'Total Seats' }).fill("200");

    // await page.getByRole('textbox', { name: 'Image URL (optional)' }).fill('https://rahulshettyacademy.com/client/#/dashboard/thanks?prop=%5B%226b1d9f2bf1e24e33a3f77b85%22%5D');

    // await page.getByRole('button', { name: '+ Add Event' }).click();


    // const eventRow = page.getByRole('row').filter({ hasText: eventTitle });
    // await expect(eventRow).toBeVisible();
    // await expect(eventRow).toContainText('Workshop');
    // await expect(eventRow).toContainText('Hyderabad');
    // await expect(eventRow).toContainText('30 Dec 2026');
    // await expect(eventRow).toContainText('$220');
    // await expect(eventRow).toContainText('/200');


    // ================ Events page ========================= //
    await page.getByTestId("nav-events").click();

    // =============== Book Now ========================== //
    // await page.getByRole("button", { hasText: 'Book Now' }).click();

    await page.getByRole("link", { name: eventTitle }).isVisible();
    await page.getByRole('article').filter({ hasText: 'WorkshopPlaywright' }).getByTestId('book-now-btn').click();

    await page.getByRole("heading", { name: eventTitle }).isVisible();

    const incrementButton = page.getByRole("button", { name: "+", exact: true });

    const quantity = page.locator(".ticket-count").textContent();

    async function incrementToTen(quantity = 1) {
        if (quantity === 10) {
            await expect(incrementButton).toBeDisabled();
            return;
        }

        await expect(incrementButton).toBeEnabled();
        await incrementButton.click();
        await incrementToTen(quantity + 1);
    }

    await incrementToTen();

    // await page.pause();
    await page.getByRole("textbox",{name : 'Full Name'}).fill('Ichigo');

    await page.getByRole("textbox",{name : 'Email'}).fill('ichigo31@gmail.com');

    await page.getByRole("textbox",{name : 'phone'}).fill('+9713214567');

    await page.getByRole("button",{name : 'Confirm Booking'}).click();


    await page.pause();
});

