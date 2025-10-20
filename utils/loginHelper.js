
const { chromium } = require('@playwright/test');
const { validUser } = require('../fixtures/credentials');

// This class is required if you want to use the pre-authenticated state in your tests.
async function createStorageState(outputPath = 'playwright/.auth/storageState.json') {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.fill('input[name="username"]', validUser.username);
    await page.fill('input[name="password"]', validUser.password);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
      page.click('button[type="submit"], button:has-text("Login")'),
    ]);
    await context.storageState({ path: outputPath });
    console.log('Storage state saved to', outputPath);
  } finally {
    await browser.close();
  }
}

if (require.main === module) {
  createStorageState().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

module.exports = { createStorageState };
