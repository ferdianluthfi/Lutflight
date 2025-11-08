import { test, expect } from '@playwright/test';

test.describe('Luthflight - Visual Regression Tests', () => {
  test('should match homepage visual snapshot', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    // Take a screenshot for visual comparison
    await expect(page).toHaveScreenshot('homepage.png', {
      maxDiffPixels: 100,
    });
  });

  test('should match mobile homepage visual snapshot', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      maxDiffPixels: 100,
    });
  });

  test('should match tablet homepage visual snapshot', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    await expect(page).toHaveScreenshot('homepage-tablet.png', {
      maxDiffPixels: 100,
    });
  });
});
