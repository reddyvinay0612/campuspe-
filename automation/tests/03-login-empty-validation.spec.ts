import { test, expect } from '@playwright/test';
import { openLogin, loginButton, emailField } from './helpers';

// Scenario 3: empty form triggers validation or disables submit, stays in Sign In modal (maps to TC-LOGI-004)
test('submitting empty login form shows validation', async ({ page }) => {
  await openLogin(page);
  const submit = loginButton(page);

  if (await submit.isDisabled().catch(() => false)) {
    await expect(submit).toBeDisabled();
    return;
  }

  await submit.click();
  await expect(emailField(page)).toBeVisible();
  const messages = page.getByText(/required|enter|invalid|cannot be empty|please/i);
  const nativeInvalid = page.locator('input:invalid');
  expect((await messages.count()) + (await nativeInvalid.count())).toBeGreaterThan(0);
});
