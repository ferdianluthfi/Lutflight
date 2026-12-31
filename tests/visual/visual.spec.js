import { test, expect } from '../../fixtures/pageFixtures.js';

// Baselines are generated on the CI runner image (see README.md). They differ
// between operating systems, so other platforms need their own.
test.describe('Luthflight - Visual Regression Tests', () => {
  const viewports = {
    homepage: { width: 1280, height: 720 },
    'homepage-mobile': { width: 375, height: 667 },
    'homepage-tablet': { width: 768, height: 1024 },
  };

  for (const [name, viewport] of Object.entries(viewports)) {
    test(`should match ${name} snapshot`, async ({ homePage, page }) => {
      await page.setViewportSize(viewport);
      await homePage.goto();
      await expect(homePage.heading).toBeVisible();
      await expect(page).toHaveScreenshot(`${name}.png`, { maxDiffPixels: 100 });
    });
  }
});
