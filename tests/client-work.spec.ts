import { test, expect } from '@playwright/test';

test('Navigate to Client Work Page', async ({ page }) => {
  // Step 1: Open the EPAM website
  await page.goto('https://www.epam.com/');

  // Step 2: Click on the "Services" link in the header menu
  await page.getByRole('link', { name: 'Services' }).click();

  // Step 3: Click on the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Step 4: Check that the text "Client Work" is visible on the page
  await expect(page.getByText('Client Work')).toBeVisible();
});