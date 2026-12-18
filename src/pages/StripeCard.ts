import { expect, type Locator, type Page } from 'patchright/test';
import { testIds } from '../test-data/locator_ids';

export class StripeCard {
  readonly page: Page;
  readonly cardNumberInput: Locator;
  readonly cardExpiryInput: Locator;
  readonly cardSecurityCodeInput: Locator;
  readonly invalidCardNumberError: Locator;
  readonly incompleteCardNumberError: Locator;
  readonly expiredCardError: Locator;
  readonly incompleteExpiryError: Locator;
  readonly incompleteCvcError: Locator;

  constructor(page: Page) {
    this.page = page;

    const ids = testIds(page).stripePaymentFormIds;
    this.cardNumberInput = ids.cardNumberInput;
    this.cardExpiryInput = ids.cardExpiryInput;
    this.cardSecurityCodeInput = ids.cardSecurityCodeInput;
    this.invalidCardNumberError = ids.invalidCardNumberError;
    this.incompleteCardNumberError = ids.incompleteCardNumberError;
    this.expiredCardError = ids.expiredCardError;
    this.incompleteExpiryError = ids.incompleteExpiryError;
    this.incompleteCvcError = ids.incompleteCvcError;
  }

  // Actions
  async fillAll(cardNumber: string, cardExpiry: string, cardSecurityCode: string) {
    await this.cardNumberInput.click();
    await this.cardNumberInput.fill(cardNumber);
    await this.cardExpiryInput.click();
    await this.cardExpiryInput.clear();
    await this.cardExpiryInput.fill(cardExpiry);
    await this.cardSecurityCodeInput.click();
    await this.cardSecurityCodeInput.clear();
    await this.cardSecurityCodeInput.fill(cardSecurityCode);
  }

  async fillCardNumber(cardNumber: string) {
    await this.cardNumberInput.click();
    await this.cardNumberInput.fill(cardNumber);
  }

  async fillCardExpiry(cardExpiry: string) {
    await this.cardExpiryInput.click();
    await this.cardExpiryInput.clear();
    await this.cardExpiryInput.fill(cardExpiry);
  }

  async fillCardSecurityCode(cardSecurityCode: string) {
    await this.cardSecurityCodeInput.click();
    await this.cardSecurityCodeInput.clear();
    await this.cardSecurityCodeInput.fill(cardSecurityCode);
  }

  //Asserts
  async assertStripeFieldsVisibility(visible: boolean) {
    if (visible) {
    await expect(this.cardNumberInput).toBeVisible({ visible: visible });
    await expect(this.cardExpiryInput).toBeVisible({ visible: visible });
    await expect(this.cardSecurityCodeInput).toBeVisible({ visible: visible });
    } else {
      await expect(this.cardNumberInput).not.toBeVisible();
      await expect(this.cardExpiryInput).not.toBeVisible();
      await expect(this.cardSecurityCodeInput).not.toBeVisible();
    }
  }

  async assertInvalidCardNumberErrorVisible() {
    await expect(this.invalidCardNumberError).toBeVisible();
  }

  async assertIncompleteCardNumberErrorVisible() {
    await expect(this.incompleteCardNumberError).toBeVisible();
  }

  async assertExpiredCardErrorVisible() {
    await expect(this.expiredCardError).toBeVisible();
  }

  async assertIncompleteExpiryCardErrorVisible() {
    await expect(this.incompleteExpiryError).toBeVisible();
  } 

  async assertIncompleteCardSecurityCodeErrorVisible() {
    await expect(this.incompleteCvcError).toBeVisible();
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
