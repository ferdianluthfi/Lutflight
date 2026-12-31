import { test, expect } from '../../fixtures/pageFixtures.js';
import { generateRandomEmail } from '../../utils/testData.js';

// Bookings are stored in the browser's localStorage, so each test starts empty.
test.describe('Luthflight - Booking Tests', () => {
  test.beforeEach(async ({ homePage, resultsPage, bookingPage }) => {
    await homePage.goto();
    await homePage.searchFlight({ from: 'JKT', to: 'DPS', day: 15 });
    await resultsPage.bookFlight(0);
    await expect(bookingPage.heading).toBeVisible();
  });

  test('should require name and email', async ({ bookingPage }) => {
    await bookingPage.confirmButton.click();
    await expect(bookingPage.nameError).toBeVisible();
    await expect(bookingPage.emailError).toBeVisible();
    await expect(bookingPage.confirmationHeading).toBeHidden();
  });

  test('should reject an invalid email', async ({ bookingPage }) => {
    await bookingPage.confirmBooking({ name: 'Test User', email: 'not-an-email' });
    await expect(bookingPage.emailError).toBeVisible();
    await expect(bookingPage.nameError).toBeHidden();
    await expect(bookingPage.confirmationHeading).toBeHidden();
  });

  test('should save a booking with the flight date', async ({ bookingPage, tripsPage, page }) => {
    const flightDate = new Date(`${new URL(page.url()).searchParams.get('date')}T00:00:00Z`);
    const month = flightDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    const email = generateRandomEmail();

    await bookingPage.confirmBooking({ name: 'Test User', email });
    await expect(bookingPage.confirmationHeading).toBeVisible();
    await expect(page.getByRole('main')).toContainText(email);

    await bookingPage.viewBookingsLink.click();
    await expect(tripsPage.trips).toHaveCount(1);
    await expect(tripsPage.trips).toContainText('Jakarta to Denpasar (Bali)');
    await expect(tripsPage.trips).toContainText(new RegExp(`15\\s*${month}`));
  });

  for (const { action, button, status } of [
    { action: 'completed', button: 'completeButton', status: 'Completed' },
    { action: 'cancelled', button: 'cancelButton', status: 'Cancelled' },
  ]) {
    test(`should move a ${action} booking to history`, async ({ bookingPage, tripsPage }) => {
      await bookingPage.confirmBooking({ name: 'Test User', email: generateRandomEmail() });
      await bookingPage.viewBookingsLink.click();
      await tripsPage[button].click();
      await expect(tripsPage.trips).toHaveCount(0);

      await tripsPage.historyLink.click();
      await expect(tripsPage.trips).toHaveCount(1);
      await expect(tripsPage.trips).toContainText(status);
    });
  }

  test('should restore a cancelled booking with Undo', async ({ bookingPage, tripsPage }) => {
    await bookingPage.confirmBooking({ name: 'Test User', email: generateRandomEmail() });
    await bookingPage.viewBookingsLink.click();
    await tripsPage.cancelButton.click();
    await expect(tripsPage.trips).toHaveCount(0);

    await tripsPage.undoButton.click();
    await expect(tripsPage.trips).toHaveCount(1);
  });
});
