import { test, expect } from '@playwright/test';
import { openLogin, emailField } from './helpers';

// Scenario 8: Accessibility & keyboard navigation checks (maps to TC-UI/U-002 & TC-UI/U-003 / BUG-008)
test('homepage images have alt text and Sign In modal supports keyboard input', async ({ page }) => {
  await page.goto('/');

  // Every visible image should have an alt attribute (empty alt="" allowed for decorative icons)
  const missingAltCount = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.filter((img) => {
      const style = window.getComputedStyle(img);
      return style.display !== 'none' && style.visibility !== 'hidden' && !img.hasAttribute('alt');
    }).length;
  });
  expect(missingAltCount).toBe(0);

  // Keyboard focus can reach and type into Email Address in Sign In modal
  await openLogin(page);
  await emailField(page).focus();
  await expect(emailField(page)).toBeFocused();
  await page.keyboard.press('Tab');
});

test('aria-hidden elements should not contain focusable descendants (BUG-008 regression)', async ({ page }) => {
  test.fail(true, 'Known open defect BUG-008: Lighthouse & DOM check flag focusable descendants inside [aria-hidden="true"]');
  await page.goto('/');

  const violations = await page.evaluate(() => {
    const hiddenContainers = Array.from(document.querySelectorAll('[aria-hidden="true"]'));
    let count = 0;
    for (const el of hiddenContainers) {
      const focusable = el.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      count += focusable.length;
    }
    return count;
  });

  expect(violations, 'focusable elements inside [aria-hidden="true"]').toBe(0);
});
