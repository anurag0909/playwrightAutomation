// import { captureScreenshot } from '../utilities/helps.js';

const { test, expect } = require('@playwright/test');

test('First Test case using playwright, to open the browser', async ({page}) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    await page.waitForTimeout(5000);

    await page.locator('//input[@id="email"]').fill('anurag09agrawal@gmail.com');
    await page.locator('//input[@id="password"]').fill('Lazarus@10092019');

    const loginButton = page.locator('//button[@type="submit"]');

    await page.locator('//button[@type="submit"]').click();

    await page.waitForTimeout(2000);

    await loginButton.screenshot({
        path: '/Users/anuragagrawal/Desktop/projects/playwright_Automation/screenCaptures/loginButton.png'
    })

    await page.screenshot({
        path: '/Users/anuragagrawal/Desktop/projects/playwright_Automation/screenCaptures/loginError.png',
        fullPage: false
    });
    await page.waitForTimeout(2000);

    await page.locator('//div/p[contains(text(), "Invalid")]').isVisible();

    const validationMessage = await page.locator('//div/p[contains(text(), "Invalid")]').textContent();

    console.log(validationMessage);

    await page.waitForTimeout(2000);
    await console.log('Test case completed successfully');

})

test('Blank field error validation test case', async({page}) => {

    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.waitForTimeout(2000);

    await page.locator('//button[@type="submit"]').click();

    await page.locator('//form//input[@id="email"]/../p').isVisible();
    await page.locator('//form//input[@id="password"]/../p').isVisible();
    await page.screenshot({
        path: '/Users/anuragagrawal/Desktop/projects/playwright_Automation/screenCaptures/blankFieldError.png',
        fullPage: true
    });

    const emailErrorMessage = await page.locator('//form//input[@id="email"]/../p').textContent();
    const passwordErrorMessage = await page.locator('//form//input[@id="password"]/../p').textContent();

    await expect(emailErrorMessage).toBe('Enter a valid email');
    await expect(passwordErrorMessage).toBe('Password must be at least 6 characters');

})