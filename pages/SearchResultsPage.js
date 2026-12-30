import { BasePage } from './BasePage.js';

/**
 * SearchResultsPage class - Page Object for the flight results list
 */
export class SearchResultsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.resultsCount = page.locator('#results-count');
    this.flights = page.getByRole('region', { name: /flights? found/ }).getByRole('listitem');
    this.prices = this.flights.locator('.price');
    this.sortSelect = page.getByLabel('Sort by');
    // Small screens keep the filters in a dialog behind this button
    this.filtersButton = page.getByRole('button', { name: 'Filters', exact: true });
    this.maxPriceSlider = page.getByRole('slider');
  }

  /** Make the filters reachable, on any viewport */
  async openFilters() {
    if (await this.filtersButton.isVisible()) await this.filtersButton.click();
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
    await this.flights.nth(index).getByRole('button', { name: /^Book/ }).click();
  }
}
