import { test, expect } from '@playwright/test';

// Luthflight is a static site without a backend API, so these tests check what
// the server returns. Request errors are left uncaught on purpose: an
// unreachable site must fail these tests.
test.describe('Luthflight - HTTP Tests', () => {
  test('should serve the main page as HTML', async ({ request }) => {
    const response = await request.get('/');
    await expect(response).toBeOK();
    expect(response.headers()['content-type']).toContain('text/html');
    expect(await response.text()).toMatch(/<title>[^<]*Luthflight[^<]*<\/title>/);
  });

  test('should serve the script the main page loads', async ({ request }) => {
    const html = await (await request.get('/')).text();
    const script = html.match(/<script[^>]+src="([^"]+)"/)?.[1];
    expect(script, 'main page should reference a script').toBeTruthy();

    const response = await request.get(script);
    await expect(response).toBeOK();
    expect(response.headers()['content-type']).toContain('javascript');
  });

  test('should return 404 for non-existent pages', async ({ request }) => {
    const response = await request.get('/this-page-does-not-exist-12345');
    expect(response.status()).toBe(404);
  });
});
