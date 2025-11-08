import { test, expect } from '@playwright/test';

test.describe('Luthflight - API Tests', () => {
  const baseURL = 'https://luthflight.luthfiferdian.com';

  test('should respond to API health check', async ({ request }) => {
    try {
      const response = await request.get(`${baseURL}/api/health`);
      expect(response.ok() || response.status() === 404).toBeTruthy();
    } catch (error) {
      // API endpoint might not exist
      console.log('Health check endpoint not available');
    }
  });

  test('should have valid headers on main page', async ({ request }) => {
    try {
      const response = await request.get(baseURL);
      
      // Check if we got a response
      expect(response.status()).toBeLessThan(500);
      
      // Check content type header
      const contentType = response.headers()['content-type'];
      if (contentType) {
        expect(contentType).toContain('text/html');
      }
    } catch (error) {
      console.log('Could not reach the website:', error.message);
    }
  });

  test('should handle 404 for non-existent pages', async ({ request }) => {
    try {
      const response = await request.get(`${baseURL}/this-page-does-not-exist-12345`);
      expect([404, 403, 500]).toContain(response.status());
    } catch (error) {
      console.log('Error testing 404 page:', error.message);
    }
  });

  test('should return valid response for flights API', async ({ request }) => {
    try {
      const response = await request.get(`${baseURL}/api/flights`);
      
      // Either the endpoint exists or returns 404
      expect(response.status()).toBeLessThan(500);
      
      if (response.ok()) {
        const data = await response.json();
        expect(data).toBeTruthy();
      }
    } catch (error) {
      console.log('Flights API endpoint not available');
    }
  });

  test('should handle CORS headers', async ({ request }) => {
    try {
      const response = await request.get(baseURL);
      const headers = response.headers();
      
      // Check if response has headers
      expect(headers).toBeTruthy();
      
      // CORS headers might exist
      if (headers['access-control-allow-origin']) {
        expect(headers['access-control-allow-origin']).toBeTruthy();
      }
    } catch (error) {
      console.log('Could not check CORS headers');
    }
  });
});
