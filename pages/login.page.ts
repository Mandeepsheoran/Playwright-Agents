import { Page } from '@playwright/test';
import { LoginSelectors } from '../selectors/login.selectors';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async fillUsername(username: string) {
    await this.page.fill(LoginSelectors.usernameInput, username);
  }

  async fillPassword(password: string) {
    await this.page.fill(LoginSelectors.passwordInput, password);
  }

  async submit() {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
      this.page.click(LoginSelectors.submitButton),
    ]);
  }

  async submitByEnter() {
    await this.page.press(LoginSelectors.passwordInput, 'Enter');
  }

  async expectErrorVisible() {
    await this.page.waitForSelector(LoginSelectors.errorAlert, { state: 'visible', timeout: 5000 });
  }

  async isDashboardVisible() {
    return this.page.locator(LoginSelectors.dashboardHeader).first().isVisible();
  }
}
