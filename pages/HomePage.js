import { BasePage } from './BasePage.js';

/**
 * HomePage class - Page Object for the Luthflight home page and search form
 */
export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.navigation = page.getByRole('navigation', { name: 'Main' });
    this.originInput = page.getByRole('combobox', { name: 'Origin' });
    this.destinationInput = page.getByRole('combobox', { name: 'Destination' });
    this.dateButton = page.getByRole('button', { name: /^Date/ });
    this.calendar = page.getByRole('dialog', { name: 'Choose date' });
    this.searchButton = page.getByRole('button', { name: 'Search flights' });
    this.swapButton = page.getByRole('button', { name: 'Swap origin and destination' });
    this.errorMessage = page.getByRole('alert');
    this.suggestions = page.getByRole('option');
  }

  async goto() {
    await this.navigate('/');
  }

  /**
   * Type into a city field and pick the suggestion with the given airport code
   * @param {import('@playwright/test').Locator} input - City field
   * @param {string} code - Airport code, e.g. "JKT"
   */
  async selectCity(input, code) {
    await input.fill(code);
    await this.suggestions.filter({ hasText: code }).click();
  }

  /**
   * Pick a day of next month, so the date is always in the future
   * @param {number} day - Day of the month
   */
  async selectDayNextMonth(day) {
    await this.dateButton.click();
    await this.calendar.getByRole('button', { name: 'Next month' }).click();
    // Match the visible number: the full date label varies between browser versions
    await this.calendar.getByRole('button').filter({ hasText: new RegExp(`^${day}$`) }).click();
  }

  /**
   * Fill in the search form and submit it. Omitted fields are left empty.
   * The date goes first: without one, choosing the destination opens the
   * calendar by itself.
   * @param {Object} search - Search parameters
   * @param {string} [search.from] - Origin airport code
   * @param {string} [search.to] - Destination airport code
   * @param {number} [search.day] - Departure day, next month
   */
  async searchFlight({ from, to, day } = {}) {
    if (day) await this.selectDayNextMonth(day);
    if (from) await this.selectCity(this.originInput, from);
    if (to) await this.selectCity(this.destinationInput, to);
    if (from && to && !day) {
      // Close the calendar that just opened, because it covers the button on phones
      await this.calendar.waitFor();
      await this.page.keyboard.press('Escape');
      await this.calendar.waitFor({ state: 'hidden' });
    }
    await this.searchButton.click();
  }
}
