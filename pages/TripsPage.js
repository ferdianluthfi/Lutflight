import { BasePage } from './BasePage.js';

/**
 * TripsPage class - Page Object for "My trips": active bookings and history
 */
export class TripsPage extends BasePage {
  constructor(page) {
    super(page);
    this.trips = page.getByRole('article');
    this.historyLink = page.getByRole('navigation', { name: 'Trips' }).getByRole('link', { name: 'History' });
    this.completeButton = page.getByRole('button', { name: 'Mark completed' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.undoButton = page.getByRole('button', { name: 'Undo' });
  }
}
