import { BasePage } from './BasePage.js';

/**
 * HomePage class - Page Object for the Luthflight home page and search form
 */
export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.logo = page.getByAltText('Luthflight logo');
    this.navigation = page.getByRole('navigation');
    this.menuButton = page.getByRole('button', { name: 'Toggle menu' });
    this.originInput = page.getByPlaceholder('Type city or code (e.g., Jakarta or JKT)');
    this.destinationInput = page.getByPlaceholder('Type city or code (e.g., Bali or DPS)');
    this.dateInput = page.getByPlaceholder('Select departure date');
    this.searchButton = page.getByRole('button', { name: 'Search Flights' });
    this.errorMessage = page.locator('.error-message');
    this.suggestions = page.locator('.menu-item');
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
    await this.suggestions.filter({ hasText: code }).first().click();
  }

  /**
   * Pick a day of next month, so the date is always in the future
   * @param {number} day - Day of the month
   */
  async selectDayNextMonth(day) {
    await this.dateInput.click();
    await this.page.locator('.calendar-header .nav-button').last().click();
    await this.page.locator('.calendar-body').getByRole('button', { name: String(day), exact: true }).click();
  }

  /**
   * Fill in the search form and submit it. Omitted fields are left empty.
   * @param {Object} search - Search parameters
   * @param {string} [search.from] - Origin airport code
   * @param {string} [search.to] - Destination airport code
   * @param {number} [search.day] - Departure day, next month
   */
  async searchFlight({ from, to, day } = {}) {
    if (from) await this.selectCity(this.originInput, from);
    if (to) await this.selectCity(this.destinationInput, to);
    if (day) await this.selectDayNextMonth(day);
    await this.searchButton.click();
  }
}
