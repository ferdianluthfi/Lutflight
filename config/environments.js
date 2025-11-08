/**
 * Environment Configuration
 * Manages different environment settings for testing
 */

export const environments = {
  production: {
    baseUrl: 'https://luthflight.luthfiferdian.com',
    apiUrl: 'https://luthflight.luthfiferdian.com/api',
    timeout: 30000,
  },
  staging: {
    baseUrl: 'https://staging.luthflight.luthfiferdian.com',
    apiUrl: 'https://staging.luthflight.luthfiferdian.com/api',
    timeout: 30000,
  },
  development: {
    baseUrl: 'https://dev.luthflight.luthfiferdian.com',
    apiUrl: 'https://dev.luthflight.luthfiferdian.com/api',
    timeout: 30000,
  },
  local: {
    baseUrl: 'http://localhost:3000',
    apiUrl: 'http://localhost:3000/api',
    timeout: 30000,
  },
};

/**
 * Get environment configuration
 * @param {string} env - Environment name (default: production)
 * @returns {Object} Environment configuration
 */
export function getEnvironment(env = 'production') {
  return environments[env] || environments.production;
}

/**
 * Get current environment from NODE_ENV or default to production
 * @returns {Object} Current environment configuration
 */
export function getCurrentEnvironment() {
  const env = process.env.NODE_ENV || process.env.TEST_ENV || 'production';
  return getEnvironment(env);
}
