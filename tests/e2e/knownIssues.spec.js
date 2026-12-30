import { test, expect } from '../../fixtures/pageFixtures.js';

// Real bugs in Luthflight. `test.fail()` still runs each test and expects it to
// fail, so CI turns red once the bug is fixed and the marker must be removed.
// It is called right before the final assertion, so any earlier error (such as
// an unreachable site) still fails the test.
test.describe('Luthflight - Known Issues', () => {
  test.describe('in Jakarta time', () => {
    test.use({ timezoneId: 'Asia/Jakarta' });

    test('should search for the day that was picked', async ({ homePage, page }) => {
      await homePage.goto();
      await homePage.searchFlight({ from: 'JKT', to: 'DPS', day: 15 });
      await page.waitForURL(/\/search\?/);
      test.fail(true, 'The date picker converts local midnight to UTC, which is the day before in UTC+7');
      expect(new URL(page.url()).searchParams.get('date')).toMatch(/-15$/);
    });
  });

  test('should store the flight date on the booking', async ({ homePage, resultsPage, bookingPage, bookingsPage, page }) => {
    await homePage.goto();
    await homePage.searchFlight({ from: 'JKT', to: 'DPS', day: 15 });
    await page.waitForURL(/\/search\?/);
    const flightDate = new URL(page.url()).searchParams.get('date');
    await resultsPage.bookFlight(0);
    await bookingPage.confirmBooking({ name: 'Test User', email: 'test@example.com' });
    await bookingPage.viewBookingsButton.click();
    test.fail(true, 'Bookings are saved with today\'s date instead of the flight date');
    await expect(bookingsPage.bookings).toContainText(`on ${flightDate}`);
  });

  test('should open a page from its direct link', async ({ request }) => {
    const response = await request.get('/history');
    test.fail(true, 'The host returns 404 for every route except the home page');
    expect(response.status()).toBe(200);
  });
});
