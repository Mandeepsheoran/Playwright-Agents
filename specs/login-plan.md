# OrangeHRM Login Test Plan

Target: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

This document defines a concise set of Playwright tests for the OrangeHRM demo login page: a happy-path login and an invalid-credentials negative test. It also lists acceptance criteria (AC), accessibility checks, visual/design checks, and selector/fixture recommendations for reliable automation.

## High-level scope

- Happy path: user logs in with valid credentials and reaches the dashboard/main page.
- Invalid credentials: attempt login with wrong password and verify error message and no redirect.
- Accessibility checks: keyboard navigation, form labels, role attributes, focus order, and basic automated ARIA/contrast checks.
- Design checks: responsive layout at common viewports, visual states (disabled/enabled, focus, error), and screenshot comparisons for important states.
- Selector & fixture notes: deterministic selectors, baseURL and credential fixtures, and test data handling.

---

## Tests

1) Happy path — valid credentials
- Steps:
  1. Navigate to the login page (use baseURL `/web/index.php/auth/login`).
  2. Assert the login form is visible and inputs for username and password are present and enabled.
  3. Fill username and password with valid credentials (see fixtures).
  4. Click the login button (or press Enter).
  5. Wait for navigation/appearance of a dashboard-specific element (e.g., a header or sidebar unique to logged-in state).
- Acceptance Criteria (AC):
  - Page URL changes away from `/auth/login` (or contains `/dashboard`/app-specific path).
  - A dashboard element (logo, "Dashboard" header, or employee list) is visible.
  - No visible login error message.
  - Session cookie or localStorage auth token exists (if applicable).
- Success criteria: test ends with an assertion that confirms the user is logged in and the dashboard is interactive.

2) Invalid credentials — wrong password
- Steps:
  1. Navigate to the login page.
  2. Fill the username with a valid username and the password with an incorrect value.
  3. Click the login button.
  4. Assert that the page does not redirect to the dashboard and an inline error message appears.
- Acceptance Criteria (AC):
  - URL remains the login route (`/auth/login`).
  - An error alert/message is visible with expected text (e.g., "Invalid credentials" or the message shown by the app).
  - Login inputs remain visible and focusable.
  - No authenticated dashboard elements are present.
- Success criteria: test ends with clear failure-mode assertions (error visible, no navigation).

---

## Accessibility tests (a11y)
Include these checks for both states (pre-login, failed login) and once after successful login (if applicable):

- Automated checks with Playwright's accessibility snapshot or axe/core integration:
  - Run an axe scan and assert no critical violations.
- Keyboard-only navigation:
  - Tab through the form: username -> password -> login button. Ensure focus order is logical and visible.
  - Press Enter while focused on password to submit.
- Form labels and roles:
  - Verify input fields have associated <label> elements or aria-label attributes.
  - Buttons have discernible names (accessible name) and correct role.
- Focus management:
  - On invalid login, focus moves to the error alert or the first invalid field.
- Contrast & visual checks (optional automated or manual):
  - Ensure button text and input text meet contrast thresholds against background.

Expected AC: no critical a11y violations; keyboard flow works and error announcements (aria-live) occur for failures.

---

## Design & visual tests
- Visual states to capture as screenshots:
  - Initial login form at desktop width (e.g., 1280x800).
  - Login form on mobile portrait (e.g., 375x812).
  - Focus state on username and password inputs.
  - Disabled state (if any) for login button when fields empty.
  - Error message state after failed login.
- Visual assertions:
  - Compare key screenshots with stored golden images (small tolerance for anti-aliasing).
  - Ensure layout doesn't break at mobile/desktop breakpoints.

---

## Selectors & fixture notes
- Prefer data-testids or data-qa attributes if available. If not, use robust CSS selectors anchored to stable attributes or text.
- Suggested selectors (inspect live site and adapt if necessary):
  - Username input: `input[name="username"]` or `input[placeholder="Username"]`.
  - Password input: `input[name="password"]` or `input[placeholder="Password"]`.
  - Login button: `button[type="submit"]` or a button with text `Login`.
  - Error alert: an element with role `alert` or a container with a class like `.oxd-alert` (use app-specific class if present).
  - Post-login dashboard selector: header text `Dashboard`, or `nav`/sidebar component unique to authenticated users.

Fixtures and test data:
- Add a test fixture `validUser` with fields `{ username: "Admin", password: "admin123" }` (these are the demo credentials for the OrangeHRM demo).
- Keep credentials in test fixtures or Playwright .env (avoid committing secrets; demo creds are fine here).
- Base URL: set Playwright config `baseURL: 'https://opensource-demo.orangehrmlive.com'` and navigate using the path portion.
- Use a `login` helper or fixture that performs login via UI for end-to-end tests. For faster setup in e2e suites, consider programmatic login by setting storage state after authenticating once.

---

## Edge cases and notes
- Account lockout: unlikely on the demo site, but tests should avoid hammering repeated failed logins.
- Rate limits and captchas: not expected on the demo site; if seen, switch to storage-state-based auth.
- Timeouts: prefer explicit waits for important post-login selector instead of fixed sleeps.

---

## Quick test contract (inputs/outputs)
- Inputs: baseURL, credentials fixture (username/password), viewport size, expected messages.
- Outputs: pass/fail, screenshots (for visual tests), accessibility report (axe), and storageState file if using programmatic auth.

---

## Minimal Playwright test examples (pseudocode)
- Happy path: fill username/password, click submit, wait for dashboard selector, expect visible.
- Invalid: fill valid username + wrong password, click submit, expect alert visible with error text.

---

## Next steps / Implementation notes
- Implement tests under `tests/` (e.g., `tests/login.spec.ts`) using the suggested fixtures.
- Add visual goldens under `tests/goldens/` and an `a11y` script to run axe scans.


---

Prepared by: test plan generator
Date: 2025-10-19
