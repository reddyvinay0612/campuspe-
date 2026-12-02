import { test, expect } from '@playwright/test';
import {
  login,
  expectLoggedIn,
  expectLoggedOutState,
  EMAIL,
  PASSWORD,
  PROTECTED_PATH,
} from './helpers';

// Scenario 5: logout ends session; Back button and direct URL must not expose protected section (maps to TC-SESS-001)
test('logout ends the session', async ({ page }) => {
  test.skip(!EMAIL || !PASSWORD, 'Set TEST_EMAIL and TEST_PASSWORD in automation/.env (authorized account)');
  await login(page);
  await expectLoggedIn(page);

  // Wait for the Sign In modal backdrop to disappear completely before opening the profile menu.
  await expect(page.getByRole('dialog', { name: /Welcome\s*Back/i })).toBeHidden({ timeout: 10_000 });

  const directLogout = page
    .getByRole('button', { name: /log ?out|sign ?out/i })
    .or(page.getByRole('link', { name: /log ?out|sign ?out/i }))
    .first();

  if (!(await directLogout.isVisible().catch(() => false))) {
    const userMenu = page.locator('button.topbar-chip[aria-haspopup="menu"]').first();
    await expect(userMenu).toBeVisible({ timeout: 10_000 });
    await userMenu.click();
    if ((await userMenu.getAttribute('aria-expanded')) !== 'true') {
      await page.waitForTimeout(500);
      await userMenu.click();
    }
    await expect(userMenu).toHaveAttribute('aria-expanded', 'true', { timeout: 5_000 });
  }

  await page
    .getByRole('button', { name: /log ?out|sign ?out/i })
    .or(page.getByRole('menuitem', { name: /log ?out|sign ?out/i }))
    .or(page.getByText(/log ?out|sign ?out/i))
    .first()
    .click();

  await expectLoggedOutState(page);
  await page.goto(PROTECTED_PATH);
  await expectLoggedOutState(page);
  await page.goBack();
  await expectLoggedOutState(page);
});
