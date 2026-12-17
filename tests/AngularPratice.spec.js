let { test, expect } = require('@playwright/test');

test('Locator practice', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel('Name').isVisible();
    await page.locator('form input[name="name"]').fill('Ashwin');

    await page.locator('form input[name="email"]').fill('ashwin@example.com');

    await page.getByLabel("Check me out if you Love IceCreams!").click();

    await page.getByLabel("Gender").selectText('Female');

    await page.getByLabel("Student").click();
    await page.getByLabel("Employed").check();

    await page.getByPlaceholder("Password").fill('123456');

    await page.getByRole("button", { name: 'Submit', exact: true }).click();

    await page.getByText("Success! The Form has been submitted successfully!").isVisible();


    await page.getByText('Shop').click();

    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click();

    await page.pause();
});


test('Timeout practice', async ({ page }) => {

    test.setTimeout(8000); //The test timoeout is set to 1 ms due to which it will fail
    // The entire test must execute within 1 ms which is not possied for which it will throw error

    // wherever slowExpect is used it has the waittime of 10sec where the element can appear in 10s 
    // This assertion is only applicable within this test
    // const slowExpect = expect.configure({ timeout: 0 });

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel('Name').isVisible();
    await page.locator('form input[name="name"]').fill('Ashwin');

    await page.locator('form input[name="email"]').fill('ashwin@example.com');

    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await (expect(page.getByLabel("Check me out if you Love IceCreams!").isVisible())); // 10 sec wait period

    await page.getByLabel("Gender").selectText('Female');

    await page.getByLabel("Student").click();
    await page.getByLabel("Employed").check();

    await page.getByPlaceholder("Password").fill('123456');

    await page.getByRole("button", { name: 'Submit', exact: true }).click();

    await page.getByText("Success! The Form has been submitted successfully!").isVisible();
    await expect(page.getByText("Success! The Form has been submitted successfully!").isVisible({timeout:2000})); //Default wait set in config page
    // Unless timeout is explicit set it will follow default timeout

    await page.getByText('Shop').click();

    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click();

    await page.pause();
});