import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { BookingPage } from '../pages/BookingPage.js';
import { TripsPage } from '../pages/TripsPage.js';

/**
 * Custom test fixtures with page objects
 */
export const test = base.extend({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  resultsPage: async ({ page }, use) => use(new SearchResultsPage(page)),
  bookingPage: async ({ page }, use) => use(new BookingPage(page)),
  tripsPage: async ({ page }, use) => use(new TripsPage(page)),
});

export { expect } from '@playwright/test';
