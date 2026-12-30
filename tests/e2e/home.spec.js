import { test, expect } from '../../fixtures/pageFixtures.js';

test.describe('Luthflight - Home Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('should load the home page', async ({ homePage, page }) => {
    await expect(page).toHaveTitle(/Luthflight/);
    await expect(homePage.heading).toHaveText('Find your next flight');
    await expect(homePage.navigation.getByRole('link', { name: 'Luthflight, home' })).toBeVisible();
  });

  test('should show an empty search form', async ({ homePage }) => {
    await expect(homePage.originInput).toHaveValue('');
    await expect(homePage.destinationInput).toHaveValue('');
    await expect(homePage.dateButton).toContainText('Select date');
    await expect(homePage.searchButton).toBeEnabled();
  });

  for (const [device, viewport] of Object.entries({
    desktop: { width: 1280, height: 720 },
    mobile: { width: 375, height: 667 },
  })) {
    test(`should navigate to My trips on ${device}`, async ({ homePage, page }) => {
      await page.setViewportSize(viewport);
      await homePage.navigation.getByRole('link', { name: 'My trips' }).click();
      await expect(page).toHaveURL('/active');
      await expect(page.getByRole('heading', { name: 'My trips' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'No active bookings yet' })).toBeVisible();
    });
  }
});
