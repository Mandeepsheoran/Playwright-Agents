import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { validUser, invalidUser } from '../fixtures/credentials';
import { LoginSelectors } from '../selectors/login.selectors';

test.describe('OrangeHRM Login', () => {
  test('Happy path — logs in with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await expect(page.locator(LoginSelectors.usernameInput)).toBeVisible();
    await expect(page.locator(LoginSelectors.passwordInput)).toBeVisible();

    await login.fillUsername(validUser.username);
    await login.fillPassword(validUser.password);

    // Click the login button and wait for a stable post-login element.
    // The app is an SPA so full navigation may not occur; waiting for the
    // PIM menu item (commonly shown after login) is more reliable than
    // waiting for a navigation event.
    await page.click(LoginSelectors.submitButton);
    await page.waitForSelector('text=PIM', { timeout: 10000 });
    const PIM = page.locator('text=PIM');
    await expect(PIM).toBeVisible({ timeout: 10000 });

    // Ensure no error alert is present after successful login
    await expect(page.locator(LoginSelectors.errorAlert)).toHaveCount(0);
  });

  test('Invalid credentials — shows error and does not login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.fillUsername(invalidUser.username);
    await login.fillPassword(invalidUser.password);

    await Promise.all([
      page.waitForTimeout(500),
      page.click(LoginSelectors.submitButton),
    ]);

    await login.expectErrorVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.locator('text=Dashboard')).toHaveCount(0);
  });
});