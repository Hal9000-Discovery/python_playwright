import { test, expect } from "@playwright/test";

test("Selectors Demo", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.pause();

  //using any object property
  await page.click("id=user-name");
  await page.locator("id=user-name").fill("Edison");
  //  using CSS Selector
  await page.locator("#login-button").click();
  await page.pause();
  // using XPath
  await page.locator('xpath=//input[@id="user-name"]').fill("Faraday");
  await page.locator('//input[@id="user-name"]').fill("Sanghara");
  // using text
  await page.locator("text=Login").click();
  await page.locator('input:has-text("LOGIN")').click();
});
