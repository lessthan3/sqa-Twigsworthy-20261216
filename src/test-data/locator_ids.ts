import type { Page } from 'patchright/test';

export const testIds = (page: Page) => ({
  getAccessButton: page.getByRole('button', { name: 'Get Access' }),
  videoInCart: page
    .locator('div')
    .filter({ hasText: /^androidpauses\.mp4androidpauses\.mp4$/ })
    .first(),
  buyRadioButton: page.getByRole('radio', { name: 'Buy' }),
  rentRadioButton: page.getByRole('radio', { name: 'Rent' }),
  completePurchaseButton: page.getByRole('button', { name: 'Complete Purchase', exact: true }),

  userInfoInputIds: {
    cardNameInput: page.getByRole('textbox', { name: 'Name as appears on the card' }),
    cardCountryInput: page
      .getByTestId('countryCodeBillingSelect')
      .getByRole('combobox', { name: 'Select Country' }),
    cardCountryOption: (country: string) =>
      page.getByRole('option', { name: country, exact: true }),
    cardStateInput: page
      .getByTestId('stateCodeBillingSelect')
      .getByRole('combobox', { name: 'State...' }),
    cardStateOption: (state: string) =>
      page.getByRole('option', { name: state, exact: true }),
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
      .frameLocator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .getByRole('textbox', { name: 'Card number' }),
    cardExpiryInput: page
      .frameLocator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .getByRole('textbox', { name: 'Expiration date' }),
    cardSecurityCodeInput: page
      .frameLocator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .getByRole('textbox', { name: 'Security code' }),
    invalidCardNumberError: page
      .locator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .first()
      .contentFrame()
      .getByText(/your card number is invalid/i),
    incompleteCardNumberError: page
      .locator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .first()
      .contentFrame()
      .getByText(/your card number is incomplete/i),
    expiredCardError: page
      .locator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .first()
      .contentFrame()
      .getByText(/Your card’s expiration year is in the past/i),
    incompleteExpiryError: page
      .locator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .first()
      .contentFrame()
      .getByText(/your expiration date is incomplete/i),
    incompleteCvcError: page
      .locator(
        'iframe[name^="__privateStripeFrame"][title="Secure payment input frame"]:not([aria-hidden="true"])'
      )
      .first()
      .contentFrame()
      .getByText(/your security code is incomplete/i)
  },
});
