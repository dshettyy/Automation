
const { test, expect } = require('@playwright/test');

test("Practice Form Automation", async ({ page }) => {

    await page.goto("https://demoqa.com/automation-practice-form");

    console.log("Practice form opened successfully");

    await page.locator("#firstName").fill("Tom");
    console.log("First name entered");

    await page.locator("#lastName").fill("Smith");
    console.log("Last name entered");

    await page.locator("#userEmail").fill("tomsmith@example.com");
    console.log("Email entered");

    await page.getByText("Male", { exact: true }).click();
    console.log("Gender selected");

    await page.locator("#userNumber").fill("1234567891");
    console.log("Mobile number entered");

    await page.locator("#dateOfBirthInput").fill("11 Nov 2005");

    await page.locator("#subjectsInput").fill("Maths");
    await page.keyboard.press("Enter");
    console.log("Subject entered");

    await page.getByText("Sports", { exact: true }).click();
    console.log("Hobby selected");

    await page.locator("#currentAddress").fill("Mangaluru, Karnataka");
    console.log("Address entered");

    await page.locator("#state").click();
    await page.getByText("NCR", { exact: true }).click();

    await page.locator("#city").click();
    await page.getByText("Delhi", { exact: true }).click();

    console.log("State and city selected");

    await page.locator("#submit").click();
    console.log("Form submitted");

    await expect(page.locator("#example-modal-sizes-title-lg"))
        .toHaveText("Thanks for submitting the form");

    console.log("Success message verified");

    await page.waitForTimeout(3000);

    console.log("Practice Form Automation completed successfully!");

});
