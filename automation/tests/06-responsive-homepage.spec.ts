import { test, expect } from '@playwright/test';

// Scenario 6: no horizontal overflow at common widths
for (const width of [375, 768, 1366]) {
  test(`homepage has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBeFalsy();
  });
}
