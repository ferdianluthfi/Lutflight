/**
 * Test data helpers for generating test data
 */

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string} Random string
 */
export function generateRandomString(length = 10) {
  return Math.random().toString(36).substring(2, length + 2);
}

/**
 * Generate random email
 * @returns {string} Random email
 */
export function generateRandomEmail() {
  return `test_${generateRandomString(8)}@example.com`;
}

/**
 * Generate future date
 * @param {number} daysAhead - Number of days ahead
 * @returns {string} Date in YYYY-MM-DD format
 */
export function getFutureDate(daysAhead = 7) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}

/**
 * Format date to YYYY-MM-DD
 * @param {Date} date - Date object
 * @returns {string} Formatted date
 */
export function formatDate(date) {
  return date.toISOString().split('T')[0];
}

/**
 * Get current timestamp
 * @returns {string} Timestamp
 */
export function getTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

/**
 * Sample flight search data
 */
export const sampleFlightData = {
  from: 'Jakarta',
  to: 'Bali',
  date: getFutureDate(7),
};

/**
 * Sample cities for flight search
 */
export const cities = [
  'Jakarta',
  'Bali',
  'Surabaya',
  'Medan',
  'Bandung',
  'Yogyakarta',
  'Makassar',
  'Semarang',
];
