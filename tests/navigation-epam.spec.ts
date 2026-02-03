import { test, expect } from '@playwright/test';

// Test description
// This test navigates through the EPAM website from the homepage to verify visibility of "Client Work"
test('Navigate to EPAM Client Work', async ({ page }) => {

  // Step 1: Go to https://www.epam.com/
  await page.goto('https://www.epam.com/');

  // Step 2: Click on "Services" in the header menu
  await page.locator('text=Services').click();

  // Step 3: Click on the "Explore Our Client Work" link
  await page.locator('text=Explore our client work').click();

  // Step 4: Check that "Client Work" text is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible();

});
