import { test, expect } from "@playwright/test";

//----------------------------------------------------------------
// Test 1: Using Browser Context directly
//----------------------------------------------------------------
test("Browser Context Playwright test", async ({ browser }) => {
  // Create a new browser context (like a fresh browser profile)
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://google.com");

  // Add an assertion for clarity
  await expect(page).toHaveTitle(/Google/);

  // Clean up
  await context.close();
});

//----------------------------------------------------------------
// Test 2: Using Browser Context directly
//----------------------------------------------------------------
//test.only("Page Playwright test", async ({ page }) => {
test("Page Playwright test", async ({ page }) => {
  // Navigate to Google
  await page.goto("https://google.com");

  // get title - assertion
  console.log(await page.title());

  // Check that the title contains "Google"
  await expect(page).toHaveTitle(/Google/);
});

//----------------------------------------------------------------
// Test 3: More Validation Tests
//----------------------------------------------------------------
test.only("Browser Context Playwright test one", async ({ browser }) => {
  const url = "https://rahulshettyacademy.com/angularpractice/";

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(url);
  console.log(await page.title());

  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').fill("David");

  // Selector to find elements on a page css, xpath
});
