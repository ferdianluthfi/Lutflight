import { test, expect } from '../../fixtures/pageFixtures.js';
import { logStep } from '../../utils/helpers.js';

test.describe('Luthflight - Home Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    logStep('Navigate to home page');
    await homePage.goto();
  });

  test('should load home page successfully', async ({ homePage, page }) => {
    logStep('Verify page title is loaded');
    const title = await homePage.getTitle();
    expect(title).toBeTruthy();
    
    logStep('Verify page URL is correct');
    expect(page.url()).toContain('luthflight.luthfiferdian.com');
  });

  test('should display page heading', async ({ homePage }) => {
    logStep('Get page heading');
    const heading = await homePage.getHeading();
    
    logStep('Verify heading exists');
    expect(heading).toBeTruthy();
  });

  test('should have visible navigation', async ({ homePage }) => {
    logStep('Check if navigation is visible');
    const isNavVisible = await homePage.isNavigationVisible();
    
    logStep('Verify navigation is displayed');
    expect(isNavVisible).toBeTruthy();
  });

  test('should display logo', async ({ homePage }) => {
    logStep('Check if logo is visible');
    const isLogoVisible = await homePage.isVisible(homePage.selectors.logo);
    
    logStep('Verify logo is displayed');
    expect(isLogoVisible).toBeTruthy();
  });

  test('should have responsive design', async ({ page }) => {
    logStep('Test mobile viewport');
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    logStep('Verify page loads on mobile viewport');
    const title = await page.title();
    expect(title).toBeTruthy();
    
    logStep('Test tablet viewport');
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    
    logStep('Verify page loads on tablet viewport');
    expect(await page.title()).toBeTruthy();
  });
});
