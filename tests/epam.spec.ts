import { test, expect } from '@playwright/test';

test('EPAM Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await page.waitForLoadState('networkidle');

  const servicesLink = page.getByRole('link', { name: 'Services' }).first();
  await servicesLink.hover();

  const clientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work' }).first();
  await clientWorkLink.click({ force: true });

  await page.waitForLoadState('networkidle');

  const header = page.locator('h1:has-text("Client Work")');
  await expect(header).toBeVisible();
});
