import type { Page } from 'patchright/test';

export const testIds = (page: Page) => ({
  getAccessButton: page.getByRole('button', { name: 'Get Access' }),
  videoInCart: page
    .locator('div')
    .filter({ hasText: /^androidpauses\.mp4androidpauses\.mp4$/ })
    .first(),
  buyRadioButton: page.getByRole('radio', { name: 'Buy' }),
  rentRadioButton: page.getByRole('radio', { name: 'Rent' }),
  completePurchaseButton: page.getByTestId('checkoutSummaryTotal'),

  userInfoInputIds: {
    cardNameInput: page.getByRole('textbox', { name: 'Name as appears on the card' }),
    cardCountryInput: page.getByRole('combobox', { name: 'Select Country' }),
    cardStateInput: page.getByRole('combobox', { name: 'State...' }),
    zipCodeInput: page.getByTestId('codeBillingInput'),
  },

  costSummaryIds: {
    subtotal: page.getByTestId('checkoutSummarySubtotal'),
    serviceCharge: page.getByTestId('checkoutSummaryServiceCharge'),
    salesTax: page.getByTestId('checkoutSummarySalesTax'),
    totalDue: page.getByTestId('checkoutSummaryTotal'),
  },

  stripePaymentFormIds: {
    cardNumberInput: page
      .locator('iframe[name="__privateStripeFrame2197"]')
      .contentFrame()
      .getByRole('textbox', { name: 'Card number' }),
    cardExpiryInput: page
      .locator('iframe[name="__privateStripeFrame2197"]')
      .contentFrame()
      .getByRole('textbox', { name: 'Expiration date' }),
    cardSecurityCodeInput: page
      .locator('iframe[name="__privateStripeFrame2197"]')
      .contentFrame()
      .getByRole('textbox', { name: 'Security code' }),
    invalidCardNumberError: page
      .locator('iframe[name="__privateStripeFrame1356"]')
      .contentFrame()
      .getByText('Your card number is invalid.'),
    incompleteCardNumberError: page
      .locator('iframe[name="__privateStripeFrame1356"]')
      .contentFrame()
      .getByText('Your card number is incomplete.'),
    expiredCardError: page
      .locator('iframe[name="__privateStripeFrame1356"]')
      .contentFrame()
      .getByText('Your card has expired.'),
    incompleteExpiryError: page
      .locator('iframe[name="__privateStripeFrame1356"]')
      .contentFrame()
      .getByText('Your expiration date is incomplete.'),
    incompleteCvcError: page
      .locator('iframe[name="__privateStripeFrame1356"]')
      .contentFrame()
      .getByText('Your security code is incomplete.')
  },
});
