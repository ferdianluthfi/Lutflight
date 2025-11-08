import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

/**
 * Custom test fixtures with page objects
 */
export const test = base.extend({
  /**
   * HomePage fixture
   */
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

export { expect } from '@playwright/test';
