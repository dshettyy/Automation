const { test, expect } = require('@playwright/test');

test('Website Responsiveness Test', async ({ page }) => {

  
    await page.goto('https://www.automationexercise.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    console.log('Step 1: Website opened successfully');

    await page.waitForTimeout(4000);

   
    await page.setViewportSize({ width: 375, height: 667 });

    await expect(page.locator('.navbar')).toBeVisible();

    console.log('Step 2: Mobile view verified');

    await page.waitForTimeout(3000);

    
    await page.setViewportSize({ width: 768, height: 1024 });

    await expect(page.locator('.navbar')).toBeVisible();

    console.log('Step 3: Tablet view verified');

    await page.waitForTimeout(3000);

  
    await page.setViewportSize({ width: 1366, height: 768 });

    await expect(page.locator('.navbar')).toBeVisible();

    console.log('Step 4: Desktop view verified');

    await page.waitForTimeout(3000);

  
    const navigation = page.locator('.navbar');

    await expect(navigation).toBeVisible();

    console.log('Step 5: Navigation menu verified');

  
    console.log('RESPONSIVENESS TEST COMPLETED SUCCESSFULLY');

});
