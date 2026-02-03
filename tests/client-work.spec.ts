import { test, expect } from '@playwright/test';

test('Validate Client Work page navigation and content', async ({ page }) => {
  // Step 1: Navigate to EPAM's official website
  await page.goto('https://www.epam.com/');

  // Step 2: Click on the "Services" link in the header menu
  await page.getByRole('link', { name: 'Services' }).nth(1).click();
  await expect(page).toHaveURL('https://www.epam.com/services');

  // Step 3: Click on the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
  await expect(page).toHaveURL('https://www.epam.com/services/client-work');

  // Step 4: Verify that the text "Client Work" is visible on the page
  const clientWorkHeading = await page.getByRole('heading', { name: 'Client Work' });
  await expect(clientWorkHeading).toBeVisible();
});