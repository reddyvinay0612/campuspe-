import { test, expect } from '@playwright/test';

// Scenario 9: SPA routing / direct deep-link regression test (maps to TC-SECU-002 / BUG-001)
test('homepage root route returns HTTP 200', async ({ request }) => {
  const res = await request.get('/');
  expect(res.status()).toBe(200);
});

test('SPA sub-route /coming-soon/company returns HTTP 200 on direct load (BUG-001 regression)', async ({ request }) => {
  test.fail(true, 'Known open defect BUG-001: server returns 404 on direct load / F5 refresh of SPA sub-routes');
  const res = await request.get('/coming-soon/company');
  expect(res.status()).toBe(200);
});
