import { test, expect } from '@playwright/test';
import { login, emailField } from './helpers';

// Scenario 2: wrong password is rejected, stays in Sign In modal with error (maps to TC-LOGI-002 / 003)
test('wrong password shows an error and does not log in', async ({ page }) => {
  await login(page, 'qa.invalid.user@example.com', 'WrongPass#123');
  await expect(emailField(page)).toBeVisible();
  await expect(
    page.getByText(/invalid|incorrect|wrong|failed|not found|error|credentials|check/i).first(),
  ).toBeVisible({ timeout: 10_000 });
});
