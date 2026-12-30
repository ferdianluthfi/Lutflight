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
    await expect(bookingPage.confirmButton).toBeDisabled();
  });

  test('should reject an invalid email', async ({ bookingPage }) => {
    await bookingPage.confirmBooking({ name: 'Test User', email: 'not-an-email' });
    await expect(bookingPage.validationError).toHaveText('Please enter a valid email address');
    await expect(bookingPage.confirmation).toBeHidden();
  });

  test('should confirm a booking and move it to history when completed', async ({ bookingPage, bookingsPage }) => {
    const email = generateRandomEmail();
    await bookingPage.confirmBooking({ name: 'Test User', email });
    await expect(bookingPage.confirmation).toContainText('Booking Confirmed!');
    await expect(bookingPage.confirmation).toContainText(email);
    await expect(bookingPage.confirmation).toContainText('JKT → DPS');

    await bookingPage.viewBookingsButton.click();
    await expect(bookingsPage.bookings).toHaveCount(1);
    await expect(bookingsPage.bookings).toContainText('JKT → DPS');

    await bookingsPage.completeBooking();
    await expect(bookingsPage.bookings).toHaveCount(0);

    await bookingsPage.openHistory();
    await expect(bookingsPage.bookings).toContainText('Status: completed');
  });

  test('should move a cancelled booking to history', async ({ bookingPage, bookingsPage }) => {
    await bookingPage.confirmBooking({ name: 'Test User', email: generateRandomEmail() });
    await bookingPage.viewBookingsButton.click();
    await bookingsPage.cancelBooking();
    await expect(bookingsPage.bookings).toHaveCount(0);

    await bookingsPage.openHistory();
    await expect(bookingsPage.bookings).toContainText('Status: cancelled');
  });
});
