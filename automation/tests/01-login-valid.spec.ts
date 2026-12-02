import { test } from '@playwright/test';
import { login, expectLoggedIn, EMAIL, PASSWORD } from './helpers';

// Scenario 1: valid login (maps to TC-LOGI-001 valid credentials)
test('valid credentials log the user in', async ({ page }) => {
  test.skip(!EMAIL || !PASSWORD, 'Set TEST_EMAIL and TEST_PASSWORD in automation/.env (authorized account)');
  await login(page);
  await expectLoggedIn(page);
});
