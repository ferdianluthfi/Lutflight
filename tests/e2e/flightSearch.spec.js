import { test, expect } from '../../fixtures/pageFixtures.js';

test.describe('Luthflight - Flight Search Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('should suggest cities while typing', async ({ homePage }) => {
    await homePage.originInput.fill('Jakar');
    await expect(homePage.suggestions).toHaveCount(1);
    await expect(homePage.suggestions).toContainText('JKT');
  });

  test('should list flights for the chosen route', async ({ homePage, resultsPage, page }) => {
    await homePage.searchFlight({ from: 'JKT', to: 'DPS', day: 15 });

    await expect(page).toHaveURL(/\/search\?origin=JKT&destination=DPS&date=\d{4}-\d{2}-\d{2}$/);
    await expect(resultsPage.heading).toContainText('Flights from JKT to DPS');
    await expect(resultsPage.flights).toHaveCount(12);
  });

  const invalidSearches = [
    { title: 'empty fields', search: {}, error: 'Please select both origin and destination' },
    { title: 'the same origin and destination', search: { from: 'JKT', to: 'JKT' }, error: 'Origin and destination cannot be the same' },
    { title: 'no date', search: { from: 'JKT', to: 'DPS' }, error: 'Please select a travel date' },
  ];
  for (const { title, search, error } of invalidSearches) {
    test(`should reject a search with ${title}`, async ({ homePage, page }) => {
      await homePage.searchFlight(search);
      await expect(homePage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL('/');
    });
  }

  test('should sort and filter results', async ({ homePage, resultsPage }) => {
    await homePage.searchFlight({ from: 'JKT', to: 'SUB', day: 15 });
    await expect(resultsPage.flights).toHaveCount(12);

    const cheapestFirst = await resultsPage.getPrices();
    expect(cheapestFirst).toEqual([...cheapestFirst].sort((a, b) => a - b));

    await resultsPage.sortSelect.selectOption('price-desc');
    await expect.poll(() => resultsPage.getPrices()).toEqual([...cheapestFirst].reverse());

    await resultsPage.toggleFilter('Citilux');
    await expect(resultsPage.resultsCount).toContainText('3 flights found');
    await expect(resultsPage.flights.filter({ hasText: 'Citilux' })).toHaveCount(3);

    await resultsPage.toggleFilter('Citilux');
    await resultsPage.maxPriceInput.fill('750000');
    await expect(resultsPage.flights).toHaveCount(3);
    expect(Math.max(...(await resultsPage.getPrices()))).toBeLessThanOrEqual(750000);
  });
});
