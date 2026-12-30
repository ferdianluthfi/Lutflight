import { BasePage } from './BasePage.js';

/**
 * BookingPage class - Page Object for the passenger form and confirmation
 */
export class BookingPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Complete your booking' });
    this.nameInput = page.getByRole('textbox', { name: 'Full name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email address' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm booking' });
    this.nameError = page.getByText('Please enter a valid name');
    this.emailError = page.getByText('Please enter a valid email address');
    this.confirmationHeading = page.getByRole('heading', { name: 'Booking confirmed' });
    this.viewBookingsLink = page.getByRole('link', { name: 'View active bookings' });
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
