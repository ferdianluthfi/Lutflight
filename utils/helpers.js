/**
 * Common test helpers and utilities
 */

/**
 * Wait for specific time
 * @param {number} ms - Milliseconds to wait
 */
export async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry function until it succeeds or max attempts reached
 * @param {Function} fn - Function to retry
 * @param {number} maxAttempts - Maximum retry attempts
 * @param {number} delayMs - Delay between retries in ms
 */
export async function retryUntilSuccess(fn, maxAttempts = 3, delayMs = 1000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }
      await wait(delayMs);
    }
  }
}

/**
 * Generate screenshot filename with timestamp
 * @param {string} testName - Test name
 * @returns {string} Screenshot filename
 */
export function getScreenshotName(testName) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${testName}-${timestamp}`;
}

/**
 * Log test step
 * @param {string} step - Step description
 */
export function logStep(step) {
  console.log(`\n>>> ${step}`);
}
