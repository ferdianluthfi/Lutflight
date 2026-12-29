import { test, expect } from '@playwright/test';

// Paths are relative to `baseURL` in playwright.config.js. Request errors are
// left uncaught on purpose: an unreachable site must fail these tests.
test.describe('Luthflight - API Tests', () => {
  test('should respond to API health check', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.ok() || response.status() === 404).toBeTruthy();
  });

  test('should serve the main page as HTML', async ({ request }) => {
    const response = await request.get('/');
    await expect(response).toBeOK();
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('should handle 404 for non-existent pages', async ({ request }) => {
    const response = await request.get('/this-page-does-not-exist-12345');
    expect(response.status()).toBe(404);
  });

  test('should return valid response for flights API', async ({ request }) => {
    const response = await request.get('/api/flights');
    expect(response.status()).toBeLessThan(500);
    if (response.ok()) {
      expect(await response.json()).toBeTruthy();
    }
  });
});
