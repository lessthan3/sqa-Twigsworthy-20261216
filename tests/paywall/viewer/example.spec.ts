// tests/paywall/viewer/example.spec.ts
//
// Starter for the take-home part — see ../CHALLENGE.md.
//
// Specs in this folder run signed out and need no admin login:
//
//   * `page` — a signed-out page. Tests in a worker share its session, so a
//     login in one test carries over to the next.
//   * `openAnonymousPage` — opens a separate, isolated signed-out session
//     when you need a clean one (see src/fixtures/incognito.ts).
//
// Replace the test below with your own suite.

import { test, expect } from '../../../src/fixtures';
import { AdminBar } from '../../../src/pages/AdminBar';
import { CookieBanner } from '../../../src/pages/CookieBanner';
import { env } from '../../../src/utils/env';

test('example: signed-out visitor can open the site (replace me)', async ({ page }) => {
  await page.goto(env.BASE_URL);
  await new CookieBanner(page).dismissIfPresent();
  expect(await new AdminBar(page).isVisible()).toBe(false);
});
