let { test, expect } = require('@playwright/test');

// Without importing playwright/test we cannot use the test function. 
// So we need to import it with the const or let keyword.

// test("Basic first test", async ()=> {  })  is also a way to 
// make the function anonymous and async.

test("Basic first test", async function ({ page }) {
    //playwright code here

    // In Javascript it will try to perform all the action in one go, so we need to use async and await to make it wait for the action to 
    // complete before moving to the next action


    // Asychronus - When the javascript try to perform all the action in one 
    // go it is called as Asychronous.

    // After everystep we need to use await to make it wait for 
    //the action to complete before moving to the next action

    // To make the async function anonymous we can use the function keyword and then use async before it.
    // async () => { }  is also a way to make the function anonymous and async.

    await page.goto("file:///C:/Users/skonar4/Downloads/test.html");
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Delete' }).nth(1).click();
    await page.getByRole('button', { name: 'Delete' }).nth(1).highlight();
    await page.waitForTimeout(2000);
});


test('Browser Test', async ({ browser }) => {

    // async(browser) = If we simply provide browser it will consider it as 
    // a browser context and will not open a new page.
    // So we need to create a new page using the browser context.

    // {browser} will provide the input from fixture and 
    // will provide the browser context to the test function.

    // Create a new incognito browser context
    const context = await browser.newContext();
    // Create a new page inside context.
    const page = await context.newPage();

    const username = page.locator("#username");
    const password = page.locator("#password");
    const signInBtn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
    const radioButton = page.locator("span.radiotextsty");
    const agreeCheckBox = page.locator("#terms");
    const documentLink = page.locator(".blinkingText").nth(0);

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("rahulshettyacadem11y");
    await password.fill("Learning@830$3mK2");

    //
    // await documentLink.click(); //for clicking the document link we can use click() method.
    expect(await documentLink).toHaveAttribute("class", "blinkingText");
    console.log(await documentLink.isVisible());


    //-----------------Dropdown----------------------
    await dropdown.selectOption("Consultant"); //for selecting the option from the dropdown we can use selectOption() method and provide the value of the option we want to select.

    //-----------------radioButton----------------------
    await radioButton.last().click(); //for clicking the last radio button we can use last() method and then click() method.
    await page.locator("#okayBtn").click();

    console.log(await radioButton.last().isChecked());
    await expect(radioButton.last()).toBeChecked(); //for checking if the radio button is checked we can use toBeChecked() method.

    //------------CHeckbox --------------------
    await agreeCheckBox.check(); //for checking the checkbox we can use check() method.
    console.log(await agreeCheckBox.isChecked());

    await agreeCheckBox.uncheck(); //for unchecking the checkbox we can use uncheck() method.
    expect(await agreeCheckBox.isChecked()).toBeFalsy(); //for checking if the checkbox is not checked we can use isChecked() method and then toBeFalsy() method.

    await signInBtn.click();
    console.log(await page.title());

    console.log(await page.locator("[style*='block']").textContent()); //This will wait for the element to be visible on the page before moving to the next action.

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signInBtn.click();

    console.log(await page.locator(".card-title a").first().textContent());
    console.log(await page.locator(".card-title a").nth(1).textContent());
    console.log(await page.locator(".card-title a").last().textContent());

});

// In order to run only this test case we can use test.only() instead of test() and it will run only this test case and ignore the other test cases in this testfile.
test('Page Test', async ({ page }) => {

    //THe 2 line provide above is not required as we can directly use the page fixture provided by playwright/test.
    //The page fixture take cares of the browser by default
    await page.goto('https://www.google.com/');
    console.log(await page.title());
    await expect(page).toHaveTitle('Google');


    // --- Rahul shetty Academy login page ---
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('ichigo31@gmail.com');
    await page.locator('#userPassword').fill('Ichigo#31');
    await page.locator('#login').click();

    // await page.getByText('Automation Practice');

    await page.waitForLoadState('networkidle'); //This will wait for the network to be idle before moving to the next action.

    console.log(await page.locator('.card-body b').first().textContent());
    const allTextContents = await page.locator('.card-body b').allTextContents();
    console.log(allTextContents);

});

test('Window handle', async ({ browser }) => {
    // Create a new incognito browser context
    const context = await browser.newContext();
    // Create a new page inside context.
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator("a.blinkingText").nth(0);

    //Promise.all() is used to wait for multiple promises to resolve before moving to the next action.
    const [newPage] = await Promise.all([

        context.waitForEvent('page'), //context.waitForEvent('page') is used to wait for the new page to be opened before moving to the next action.
        documentLink.click(),

    ]);

    const text = await newPage.locator('.im-para.red').textContent();
    console.log(text);

    const arraytext = text.split("@");
    const domain = arraytext[1].split(" ")[0];

    console.log(domain);

    await page.locator("#username").fill(domain); //We can use the domain variable to fill the username field.

    console.log(await page.locator("#username").textContent());
    // with this we will never get the value of the username field as it is an input field and we need to use the value property to get the value of the input field.

    console.log(await page.locator("#username").inputValue());
    // with this we will get the value of the username field as it is an input field and we need to use the inputValue() method to get the value of the input field.

    await page.pause(); //This will pause the test execution and open the playwright inspector. We can use this to debug the test case.
});


test("Add to cart", async ({ browser }) => {

    test.setTimeout(20000);
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = "ichigo31@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Ichigo#31');
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');//This will wait for the network to be idle before moving to the next action.

    const products = page.locator('.card-body');
    const count = await products.count();

    console.log(await products.allTextContents());

    const productName = "ADIDAS ORIGINAL";
    for (let i = 0; i < count; ++i) {

        if (await products.nth(i).locator('b').textContent() == productName) {
            await products.nth(i).getByRole('button', { name: /Add To Cart/ }).click();
            break;
        }

    }
    const cart = await page.locator("[routerlink*='cart']");
    await cart.click();

    await page.locator("div li").first().waitFor(); //This will wait for the first product to be visible in the cart before moving to the next action.
    const isProductVisible = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    console.log(expect(isProductVisible).toBeTruthy()); //This will check if the product is visible in the cart or not.


    await page.locator("button:has-text('Checkout')").click(); //This will click on the checkout button.

    await page.locator("div.item__title:has-text('ADIDAS ORIGINAL')").waitFor(); //This will wait for the checkout page to be visible before moving to the next action.

    const isCheckoutVisible = await page.locator("div.item__details:has-text('ADIDAS ORIGINAL')").isVisible();
   console.log( expect(isCheckoutVisible).toBeTruthy()); //This will check if the checkout page is visible.

    await page.locator("input[placeholder*='Select Country']").pressSequentially('ind', { delay: 100 }); //This will type India in the country input field.")

    const dropdown = await page.locator(".ta-results"); //This will locate the dropdown element.
    await dropdown.waitFor(); //This will wait for the dropdown to be visible before moving to the next action.

    const optionsCount = await dropdown.locator("button").count(); //This will count the number of options in the dropdown.

    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent(); //This will get the text content of the option in the dropdown.
        if (text.trim() === "India") {
            await dropdown.locator("button").nth(i).click(); //This will click on the option in the dropdown.
            break;
        }
    }

    await expect(page.locator("div.user__name label")).toHaveText(email); //This will wait for the user name to be visible before moving to the next action.
    console.log(await page.locator("div.user__name label").textContent()); //This will print the user name in the console.

    const PlaceOrder = await page.locator("a.btnn:has-text('Place Order')"); //This will locate the Place Order button.
    await PlaceOrder.click(); //This will click on the Place Order button.

    await page.locator(".hero-primary").waitFor(); //This will wait for the confirmation page to be visible before moving to the next action.
    await expect(page.locator(".hero-primary")).toHaveText("Thankyou for the order."); //This will check if the confirmation page is visible.

    const Id = await page.locator("label.ng-star-inserted").textContent(); //This will get the order ID from the confirmation page.
    const orderId = Id.split(" ")[2]; //This will split the order ID from the confirmation page.
    console.log(orderId); //This will print the order ID in the console.

    const orders = page.locator("button[routerlink*='myorders']");
    await orders.click(); //This will click on the My Orders button.

    await page.locator("tbody").waitFor(); //This will wait for the My Orders page to be visible before moving to the next action.

    const orderRows = await page.locator("tbody tr");
    const orderView = await page.locator("td .btn:has-text('View')");
    const orderCount = await orderRows.count() ; //This will count the number of orders in the My Orders page.
    
    console.log("Total orders: " + orderCount); //This will print the total number of orders in the console.

    for (let i = 0; i < orderCount; ++i) {
        const orderIdText = await orderRows.nth(i).locator("th").textContent(); //This will get the order ID from the My Orders page.
        console.log("Order ID matched: " + orderIdText);
        if (orderId === orderIdText) {

            await orderView.nth(i).click(); //This will click on the View button of the order.
            break;
        }
    }
     await page.pause(); //This will wait for the order details page to be visible before moving to the next action.
}
);

test.only("Use locators", async ({ browser }) => {

    test.setTimeout(20000);
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = "ichigo31@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Ichigo#31');
    await page.getByRole('button',{name:"Login"}).click();

    await page.waitForLoadState('networkidle');//This will wait for the network to be idle before moving to the next action.

    await page.locator('.card-body').filter({hasText:'ADIDAS ORIGINAL'}).getByRole("button",{name:"Cart"}).click();

    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

    await console.log(expect(page.locator("div.cartSection").getByText("ADIDAS ORIGINAL").isVisible()));

    await page.getByRole("button",{name:"Checkout"}).click();

    await page.locator("div.item__title:has-text('ADIDAS ORIGINAL')").waitFor(); //This will wait for the checkout page to be visible before moving to the next action.
    await console.log(expect(page.locator("div.item__details").getByText(" ADIDAS ORIGINAL ").isVisible()).toBeTruthy());


    
    await page.getByPlaceholder("Select Country").pressSequentially('ind', { delay: 100 }); //This will type India in the country input field.")

    await page.getByRole("button",{name:"India"}).nth(1).click();

    await page.locator("div label").getByLabel("ichigo31@gmail.com")
    await page.getByLabel("ichigo31@gmail.com"); //This will not work beacuse the lable does not have any id or for text to identify

    await page.getByText("Place Order ").click();

    await page.locator(".hero-primary").waitFor(); //This will wait for the confirmation page to be visible before moving to the next action.
    await expect(page.getByText("Thankyou for the order.")).toBeVisible(); //This will check if the confirmation page is visible.

    const Id = await page.locator("label.ng-star-inserted").textContent(); //This will get the order ID from the confirmation page.
    const orderId = Id.split(" ")[2]; //This will split the order ID from the confirmation page.
    console.log(orderId); //This will print the order ID in the console.

    const orders = page.locator("button[routerlink*='myorders']");
    await orders.click(); //This will click on the My Orders button.

    await page.locator("tbody").waitFor(); //This will wait for the My Orders page to be visible before moving to the next action.

    const orderRows = await page.locator("tbody tr");
    const orderView = await page.locator("td .btn:has-text('View')");
    const orderCount = await orderRows.count() ; //This will count the number of orders in the My Orders page.
    
    console.log("Total orders: " + orderCount); //This will print the total number of orders in the console.

    for (let i = 0; i < orderCount; ++i) {
        const orderIdText = await orderRows.nth(i).locator("th").textContent(); //This will get the order ID from the My Orders page.
        console.log("Order ID matched: " + orderIdText);
        if (orderId === orderIdText) {

            await orderView.nth(i).click(); //This will click on the View button of the order.
            break;
        }
    }
     await page.pause(); //This will wait for the order details page to be visible before moving to the next action.
}
);