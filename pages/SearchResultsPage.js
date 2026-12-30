import { BasePage } from './BasePage.js';

/**
 * SearchResultsPage class - Page Object for the flight results list
 */
export class SearchResultsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /^Flights from/ });
    this.flights = page.getByRole('article');
    this.prices = page.locator('.price');
    this.resultsCount = page.locator('.results-count');
    this.sortSelect = page.getByLabel('Sort by');
    this.maxPriceInput = page.getByLabel('Max price (Rp)');
  }

  /**
   * Toggle an airline, stops or cabin class filter
   * @param {string} name - Filter text, e.g. "Citilux"
   */
  async toggleFilter(name) {
    await this.page.locator('.chip').filter({ hasText: name }).click();
  }

  /**
   * Get all listed prices as numbers, in display order
   * @returns {Promise<number[]>}
   */
  async getPrices() {
    const texts = await this.prices.allTextContents();
    return texts.map(text => Number(text.replace(/\D/g, '')));
  }

  /**
   * Book a flight by its position in the list
   * @param {number} index - Zero-based position
   */
  async bookFlight(index = 0) {
    await this.flights.nth(index).getByRole('button', { name: 'Book' }).click();
  }
}
