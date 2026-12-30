import { BasePage } from './BasePage.js';

/**
 * BookingsPage class - Page Object for the Active and History booking lists
 */
export class BookingsPage extends BasePage {
  constructor(page) {
    super(page);
    this.bookings = page.getByRole('article');
    this.activeLink = page.getByRole('navigation').getByRole('link', { name: 'Active' });
    this.historyLink = page.getByRole('navigation').getByRole('link', { name: 'History' });
    this.menuButton = page.getByRole('button', { name: 'Toggle menu' });
  }

  /** Open the booking history through the navigation, on any viewport */
  async openHistory() {
    if (await this.menuButton.isVisible()) await this.menuButton.click();
    await this.historyLink.click();
  }

  async completeBooking() {
    await this.page.getByRole('button', { name: 'Mark Completed' }).click();
  }

  async cancelBooking() {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
  }
}
