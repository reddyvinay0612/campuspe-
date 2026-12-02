import { test } from '@playwright/test';
import { PROTECTED_PATH, expectLoggedOutState } from './helpers';

// Scenario 4: access control, protected section is not exposed to anonymous visitor (maps to TC-SESS-002)
test('protected page redirects or blocks an anonymous visitor', async ({ page }) => {
  await page.goto(PROTECTED_PATH);
  await expectLoggedOutState(page);
});
