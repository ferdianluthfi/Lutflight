import { test, expect } from '@playwright/test';

// Real bugs in Luthflight. `test.fail()` still runs each test and expects it to
// fail, so CI turns red once the bug is fixed and the marker must be removed.
// It is called right before the final assertion, so any earlier error (such as
// an unreachable site) still fails the test.
test.describe('Luthflight - Known Issues', () => {
  test('should open a page from its direct link', async ({ request }) => {
    const response = await request.get('/history');
    test.fail(true, 'The host returns 404 for every route except the home page');
    expect(response.status()).toBe(200);
  });
});
