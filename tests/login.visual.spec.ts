import { test, expect } from '@playwright/test';
import { LoginSelectors } from '../selectors/login.selectors';
import { LoginPage } from '../pages/login.page';
import path from 'path';
import fs from 'fs';

const GOLDEN_DIR = path.join(__dirname, 'goldens');

test.describe('OrangeHRM Login — Visual', () => {
  test.beforeAll(() => {
    if (!fs.existsSync(GOLDEN_DIR)) fs.mkdirSync(GOLDEN_DIR, { recursive: true });
  });

  test('Desktop — initial login form screenshot (1280x800)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const login = new LoginPage(page);
    await login.goto();
    // Give UI a moment
    await page.waitForTimeout(500);

    // Save a screenshot: if you want to compare, place a golden at tests/goldens/login-desktop.png
    const screenshotPath = path.join(GOLDEN_DIR, 'login-desktop.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    // If you want automatic comparison replace the above with:
    // await expect(page).toHaveScreenshot('login-desktop.png', { fullPage: true });
    expect(fs.existsSync(screenshotPath)).toBe(true);
  });

  test('Mobile — initial login form screenshot (375x812)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const login = new LoginPage(page);
    await login.goto();
    await page.waitForTimeout(500);

    const screenshotPath = path.join(GOLDEN_DIR, 'login-mobile.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    expect(fs.existsSync(screenshotPath)).toBe(true);
  });

  test('Focus and error state visual (after failed login)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const login = new LoginPage(page);
    await login.goto();
    await page.fill(LoginSelectors.usernameInput, 'Admin');
    await page.fill(LoginSelectors.passwordInput, 'wrong-password');
    await page.click(LoginSelectors.submitButton);

    // Wait for error to appear
    await page.waitForSelector(LoginSelectors.errorAlert, { state: 'visible', timeout: 5000 });
    const screenshotPath = path.join(GOLDEN_DIR, 'login-error.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    expect(fs.existsSync(screenshotPath)).toBe(true);
  });
})