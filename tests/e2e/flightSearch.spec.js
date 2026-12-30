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

  test('should swap origin and destination', async ({ homePage }) => {
    await homePage.selectCity(homePage.originInput, 'JKT');
    await homePage.selectCity(homePage.destinationInput, 'SUB');
    await homePage.swapButton.click();
    await expect(homePage.originInput).toHaveValue('Surabaya');
    await expect(homePage.destinationInput).toHaveValue('Jakarta');
  });

  test.describe('in Jakarta time', () => {
    // UTC+7 once made the date picker select the day before
    test.use({ timezoneId: 'Asia/Jakarta' });

    test('should list flights for the chosen route and day', async ({ homePage, resultsPage, page }) => {
      await homePage.searchFlight({ from: 'JKT', to: 'DPS', day: 15 });

      await expect(page).toHaveURL(/\/search\?origin=JKT&destination=DPS&date=\d{4}-\d{2}-15$/);
      await expect(resultsPage.heading).toHaveText('Jakarta to Denpasar (Bali)');
      await expect(resultsPage.resultsCount).toHaveText('12 flights found');
      await expect(resultsPage.flights).toHaveCount(12);
    });
  });

  const invalidSearches = [
    { title: 'empty fields', search: {}, error: 'Please select both origin and destination' },
    { title: 'the same origin and destination', search: { from: 'JKT', to: 'JKT', day: 15 }, error: 'Origin and destination cannot be the same' },
    { title: 'no date', search: { from: 'JKT', to: 'DPS' }, error: 'Please select a travel date' },
  ];
  for (const { title, search, error } of invalidSearches) {
    test(`should reject a search with ${title}`, async ({ homePage, page }) => {
      await homePage.searchFlight(search);
      await expect(homePage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL('/');
    });
  }

  test('should sort results by price', async ({ homePage, resultsPage }) => {
    await homePage.searchFlight({ from: 'JKT', to: 'SUB', day: 15 });
    await expect(resultsPage.flights).toHaveCount(12);

    const cheapestFirst = await resultsPage.getPrices();
    expect(cheapestFirst).toEqual([...cheapestFirst].sort((a, b) => a - b));

    await resultsPage.sortSelect.selectOption('Price: High to Low');
    await expect.poll(() => resultsPage.getPrices()).toEqual([...cheapestFirst].reverse());
  });

  test('should filter results by airline and price', async ({ homePage, resultsPage, page }) => {
    await homePage.searchFlight({ from: 'JKT', to: 'SUB', day: 15 });
    await expect(resultsPage.flights).toHaveCount(12);
    await resultsPage.openFilters();

    // The count stays in the page behind the filter dialog on small screens
    const airline = page.getByRole('checkbox', { name: 'Citilux' });
    await airline.check();
    await expect(resultsPage.resultsCount).toHaveText('3 flights found');
    await airline.uncheck();
    await expect(resultsPage.resultsCount).toHaveText('12 flights found');

    await resultsPage.maxPriceSlider.fill('750000');
    await expect(resultsPage.resultsCount).toHaveText('3 flights found');
    // Filtered flights animate out, so wait for the list to settle
    await expect.poll(() => resultsPage.getPrices()).toHaveLength(3);
    expect(Math.max(...(await resultsPage.getPrices()))).toBeLessThanOrEqual(750000);
  });
});
