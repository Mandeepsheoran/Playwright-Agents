

Simple notes describing the login form structure used by tests.

- Fields:
  - Username input (name="username") — placeholder: "Username"
  - Password input (name="password") — placeholder: "Password"
  - Login button — type="submit" or text "Login"
- Accessibility:
  - Inputs should have associated labels or aria-labels
  - Login error should be reachable by screen readers (aria-live or role="alert")
