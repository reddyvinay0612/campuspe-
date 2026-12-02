import { Page, expect } from '@playwright/test';

// Credentials come from environment variables. Never hardcode or commit them.
export const EMAIL = process.env.TEST_EMAIL || '';
export const PASSWORD = process.env.TEST_PASSWORD || '';
export const LOGIN_PATH = process.env.LOGIN_PATH || '/';
export const PROTECTED_PATH = process.env.PROTECTED_PATH || '/?section=application-profile';

// CampusPe uses a "Welcome Back !" Sign In modal opened from the top-right "Sign In" button on /.
export const signInModal = (page: Page) =>
  page.locator('div, section, [role="dialog"]').filter({ hasText: /Welcome\s*Back/i }).last();

export const emailField = (page: Page) =>
  page
    .getByLabel(/email/i)
    .or(page.getByPlaceholder(/email/i))
    .or(page.locator('input[type="email"]'))
    .first();

export const passwordField = (page: Page) =>
  page
    .getByLabel(/password/i)
    .or(page.getByPlaceholder(/password/i))
    .or(page.locator('input[type="password"]'))
    .first();

// Scope submit button to the Email+Password form and exclude "Continue with Google".
export const loginButton = (page: Page) =>
  page
    .locator('form')
    .filter({ has: page.locator('input[type="password"]') })
    .getByRole('button', { name: /^(log ?in|sign ?in)/i })
    .or(page.locator('form button[type="submit"]'))
    .first();

export async function openLogin(page: Page) {
  await page.goto(LOGIN_PATH);

  // If the email input is already visible (e.g. dedicated login route or auto-opened modal), return immediately.
  if (await emailField(page).isVisible().catch(() => false)) {
    return;
  }

  const navSignIn = page
    .getByRole('button', { name: /sign ?in|log ?in/i })
    .or(page.getByRole('link', { name: /sign ?in|log ?in/i }))
    .first();

  if (!(await navSignIn.isVisible().catch(() => false))) {
    // Mobile viewport may collapse top nav into a hamburger/menu button.
    const menuBtn = page.getByRole('button', { name: /menu|open|toggle/i }).first();
    if (await menuBtn.isVisible().catch(() => false)) {
      await menuBtn.click();
    }
  }

  await navSignIn.click();
  await expect(emailField(page)).toBeVisible({ timeout: 10_000 });
}

export async function login(page: Page, email = EMAIL, password = PASSWORD) {
  await openLogin(page);
  await emailField(page).fill(email);
  await passwordField(page).fill(password);
  await loginButton(page).click();
}

export async function expectLoggedIn(page: Page) {
  // Check elements visible on both Desktop and Mobile layouts (avoid hidden sidebar items on mobile).
  await expect(
    page
      .getByRole('heading', { name: /What are you looking for today\?/i })
      .or(page.getByRole('textbox', { name: /Ask CampusPe anything/i }))
      .or(page.getByRole('button', { name: /Tracker inbox,/i }))
      .first(),
  ).toBeVisible({ timeout: 15_000 });
}

export async function expectLoggedOutState(page: Page) {
  // Desktop shows visible "Sign In", mobile shows "Open menu" (desktop Sign In is hidden in CSS), or the "Welcome Back !" modal appears.
  await expect(
    page
      .locator('button:visible')
      .filter({ hasText: /^(sign ?in|log ?in)$/i })
      .or(page.getByRole('button', { name: /open menu/i }))
      .or(page.getByRole('dialog', { name: /Welcome\s*Back/i }))
      .first(),
  ).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText(/Resume & Profile/i)).toHaveCount(0);
}
