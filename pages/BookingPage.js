import { BasePage } from './BasePage.js';

/**
 * BookingPage class - Page Object for the passenger form and confirmation
 */
export class BookingPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Complete Your Booking' });
    this.nameInput = page.getByPlaceholder('Enter your full name');
    this.emailInput = page.getByPlaceholder('your.email@example.com');
    this.confirmButton = page.getByRole('button', { name: 'Confirm Booking' });
    this.validationError = page.locator('.validation-error');
    this.confirmation = page.locator('.success-modal');
    this.viewBookingsButton = page.getByRole('button', { name: 'View Active Bookings' });
  }

  /**
   * Fill in passenger details and confirm
   * @param {Object} passenger
   * @param {string} passenger.name
   * @param {string} passenger.email
   */
  async confirmBooking({ name, email }) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.confirmButton.click();
  }
}
