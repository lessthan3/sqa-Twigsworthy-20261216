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
import { CheckOutCart } from '../../../src/pages/CheckOutCart';
import { StripeCard } from '../../../src/pages/StripeCard';
import { AuthModal } from '../../../src/pages/AuthModal';
import { env } from '../../../src/utils/env';

test('Verify credit card validation ', async ({ page }) => {
  const checkoutCart = new CheckOutCart(page);
  const stripeCard = new StripeCard(page);
  await page.goto(env.BASE_URL);
  await expect(page).toHaveURL(
    'https://dev.web.maestro.io/barbara-paxico/v/6a036b749a999d97198446a9',
  );
  await new CookieBanner(page).dismissIfPresent();
  expect(await new AdminBar(page).isVisible()).toBe(false);

  const username = env.VIEWER_USER;
  const password = env.VIEWER_PASS;
  if (!username || !password) {
    throw new Error('Set VIEWER_USER and VIEWER_PASS in .env.local.');
  }
  if (
    username === 'replace-me@example.com' ||
    password === 'replace-with-your-password'
  ) {
    throw new Error('Replace the placeholder VIEWER_USER and VIEWER_PASS values in .env.local.');
  }
  await new AuthModal(page).login(username, password);
  
  await page.getByRole('button', { name: /get access/i }).click();
  
  await checkoutCart.fillAllUserInfo('John Doe', 'United States', 'Alaska', '12345');
  await stripeCard.assertStripeFieldsVisibility(true);

  // Verify errors displayed after pressing complete purchase button with no details
  await checkoutCart.completePurchase();
  await stripeCard.assertIncompleteCardNumberErrorVisible();
  await stripeCard.assertIncompleteCardNumberErrorVisible();
  await stripeCard.assertIncompleteExpiryCardErrorVisible();
  await stripeCard.assertIncompleteCardSecurityCodeErrorVisible();

  //Verify errors displayed after filling invalid card details and pressing complete purchase button
  await stripeCard.fillAll('1234 5678 9012 3456', '01/28', '123');
  await checkoutCart.completePurchase();
  await stripeCard.assertInvalidCardNumberErrorVisible();

  //Verify errors displayed after filling incomplete card details
  // await stripeCard.fillAll('1234', '01', '12');
  // await checkoutCart.completePurchase();
  // await stripeCard.assertIncompleteCardNumberErrorVisible();
  // await stripeCard.assertIncompleteExpiryCardErrorVisible();
  // await stripeCard.assertIncompleteCardSecurityCodeErrorVisible();

  await stripeCard.fillCardNumber('4242 4242 4242 4242');
  await checkoutCart.completePurchase();
});
