import { BasePage } from './BasePage.js';

/**
 * HomePage class - Page Object for Luthflight home page
 */
export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Define selectors/locators
    this.selectors = {
      // Common selectors that might exist on a flight booking site
      searchForm: 'form[name="search"], .search-form',
      fromInput: 'input[name="from"], input[placeholder*="From"], #origin',
      toInput: 'input[name="to"], input[placeholder*="To"], #destination',
      dateInput: 'input[type="date"], input[name="date"]',
      searchButton: 'button[type="submit"], .search-btn, .btn-search',
      logo: 'img[alt*="logo"], .logo, .brand',
      navigation: 'nav, .navbar, .navigation',
    };
  }

  /**
   * Navigate to home page
   */
  async goto() {
    await this.navigate('/');
    await this.waitForPageLoad();
  }

  /**
   * Search for flights
   * @param {Object} searchData - Search parameters
   * @param {string} searchData.from - Departure location
   * @param {string} searchData.to - Destination location
   * @param {string} searchData.date - Travel date
   */
  async searchFlight(searchData) {
    if (searchData.from) {
      await this.fill(this.selectors.fromInput, searchData.from);
    }
    if (searchData.to) {
      await this.fill(this.selectors.toInput, searchData.to);
    }
    if (searchData.date) {
      await this.fill(this.selectors.dateInput, searchData.date);
    }
    await this.click(this.selectors.searchButton);
  }

  /**
   * Check if home page is loaded
   * @returns {Promise<boolean>} True if loaded
   */
  async isLoaded() {
    try {
      await this.waitForElement(this.selectors.logo, 10000);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get page heading
   * @returns {Promise<string>} Page heading text
   */
  async getHeading() {
    return await this.getText('h1');
  }

  /**
   * Check if navigation is visible
   * @returns {Promise<boolean>} True if visible
   */
  async isNavigationVisible() {
    return await this.isVisible(this.selectors.navigation);
  }
}
