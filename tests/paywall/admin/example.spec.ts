// tests/paywall/admin/example.spec.ts
//
// Starter for the live part of the interview — see ../CHALLENGE.md.
// Specs in this folder don't run until the chromium-admin project is
// uncommented in playwright.config.ts and the admin login is in .env.
//
//   * `adminPage` — already authenticated as admin, on BASE_URL, cookie
//     banner dismissed (see src/fixtures/auth.ts).
//   * `openAnonymousPage` — opens a second, isolated signed-out session
//     inside the test, to check what a viewer sees
//     (see src/fixtures/incognito.ts).

import { test, expect } from '../../../src/fixtures';
import { AdminBar } from '../../../src/pages/AdminBar';

test('example: admin shell renders (replace me)', async ({ adminPage }) => {
  const bar = new AdminBar(adminPage);
  expect(await bar.isVisible()).toBe(true);
});
