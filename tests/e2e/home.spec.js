import { test, expect } from '../../fixtures/pageFixtures.js';

test.describe('Luthflight - Home Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('should load the home page', async ({ homePage, page }) => {
    await expect(page).toHaveTitle('Luthflight');
    await expect(homePage.heading).toHaveText('Find your next flight');
    await expect(homePage.logo).toBeVisible();
  });

  test('should show the search form', async ({ homePage }) => {
    await expect(homePage.originInput).toBeVisible();
    await expect(homePage.destinationInput).toBeVisible();
    await expect(homePage.dateInput).toBeVisible();
    await expect(homePage.searchButton).toBeEnabled();
  });

  test('should show navigation links on desktop', async ({ homePage, page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    for (const name of ['Home', 'Search', 'Active', 'History']) {
      await expect(homePage.navigation.getByRole('link', { name })).toBeVisible();
    }
    await expect(homePage.menuButton).toBeHidden();
  });

  test('should open navigation from the menu button on mobile', async ({ homePage, page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const historyLink = homePage.navigation.getByRole('link', { name: 'History' });
    // The closed menu clips its links to zero height instead of hiding them
    await expect(historyLink).not.toBeInViewport();

    await homePage.menuButton.click();
    await expect(historyLink).toBeInViewport();
    await historyLink.click();
    await expect(page.getByRole('heading', { name: 'Booking History' })).toBeVisible();
  });
});
