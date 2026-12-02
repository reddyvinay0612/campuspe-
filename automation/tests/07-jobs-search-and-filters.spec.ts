import { test, expect } from '@playwright/test';
import { login, expectLoggedIn, EMAIL, PASSWORD } from './helpers';

// Scenario 7: Jobs discovery, filtering, Clear all, and friendly no-results empty state (maps to TC-JOB-001 / 002 / 004)
test('jobs page filters, clear all, and no-results state work correctly', async ({ page }) => {
  test.skip(!EMAIL || !PASSWORD, 'Set TEST_EMAIL and TEST_PASSWORD in automation/.env (authorized account)');

  await login(page);
  await expectLoggedIn(page);

  await page.goto('/?section=discover');
  await expect(page.getByRole('button', { name: 'All Types' })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('button', { name: 'View Details' }).first()).toBeVisible({ timeout: 15_000 });

  // Filter by Internship, then reset using Clear all
  await page.getByRole('button', { name: 'Internship' }).click();
  await page.getByRole('button', { name: 'Clear all' }).click();
  await expect(page.getByRole('button', { name: 'All Types' })).toBeVisible();

  // Nonsense search should render a friendly empty state rather than crashing
  const searchBox = page.getByRole('textbox', { name: /Ask CampusPe anything/i }).first();
  await searchBox.fill('fbljdfglgfie');
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await expect(page.getByText(/No jobs match these filters/i)).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('button', { name: /Clear filters/i })).toBeVisible();
});
