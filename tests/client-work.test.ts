import { test, expect } from '@playwright/test';

test('Navigate to Client Work page', async ({ page }) => {
  // Step 1: Open the website
  await page.goto('https://www.epam.com/');
  
  // Step 2: Click on the "Services" link in the header menu
  await page.locator('text=Services').first().click();

  // Step 3: Click on the "Explore Our Client Work" link
  await page.locator('text=Explore Our Client Work').click();

  // Step 4: Verify the text "Client Work" is visible
  await expect(page.locator('text=Client Work')).toBeVisible();
});