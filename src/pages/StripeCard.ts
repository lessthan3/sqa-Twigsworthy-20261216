import { expect, type Locator, type Page } from 'patchright/test';
import { testIds } from '../test-data/locator_ids';

export class StripeCard {
  readonly page: Page;
  readonly cardNumberInput: Locator;
  readonly cardExpiryInput: Locator;
  readonly cardSecurityCodeInput: Locator;

  constructor(page: Page) {
    this.page = page;

    const ids = testIds(page).stripePaymentFormIds;
    this.cardNumberInput = ids.cardNumberInput;
    this.cardExpiryInput = ids.cardExpiryInput;
    this.cardSecurityCodeInput = ids.cardSecurityCodeInput;
  }

  async fillAll(cardNumber: string, cardExpiry: string, cardSecurityCode: string) {
    await this.cardNumberInput.fill(cardNumber);
    await this.cardExpiryInput.fill(cardExpiry);
    await this.cardSecurityCodeInput.fill(cardSecurityCode);
  }

  async fillCardNumber(cardNumber: string) {
    await this.cardNumberInput.fill(cardNumber);
  }

  async fillCardExpiry(cardExpiry: string) {
    await this.cardExpiryInput.fill(cardExpiry);
  }

  async fillCardSecurityCode(cardSecurityCode: string) {
    await this.cardSecurityCodeInput.fill(cardSecurityCode);
  }

  async assertCardNumberValue(expectedValue: string) {
    await expect(this.cardNumberInput).toHaveValue(expectedValue);
  }

  async assertCardExpiryValue(expectedValue: string) {
    await expect(this.cardExpiryInput).toHaveValue(expectedValue);
  }

  async assertCardSecurityCodeValue(expectedValue: string) {
    await expect(this.cardSecurityCodeInput).toHaveValue(expectedValue);
  }
}
