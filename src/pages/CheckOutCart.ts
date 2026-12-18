import { expect, type Locator, type Page } from 'patchright/test';
import { testIds } from '../test-data/locator_ids';

export class CheckOutCart {
  readonly page: Page;
  readonly root: Locator;
  readonly getAccessButton: Locator;
  readonly videoInCart: Locator;
  readonly buyRadioButton: Locator;
  readonly rentRadioButton: Locator;
  readonly completePurchaseButton: Locator;
  readonly userInfoInputIds: {
    cardNameInput: Locator;
    cardCountryInput: Locator;
    cardCountryOption: (country: string) => Locator;
    cardStateInput: Locator;
    cardStateOption: (state: string) => Locator;
    zipCodeInput: Locator;
  };
  readonly costSummaryIds: {
    subtotal: Locator;
    serviceCharge: Locator;
    salesTax: Locator;
    totalDue: Locator;
  };

  constructor(page: Page) {
    this.page = page;

    const ids = testIds(page);
    this.root = ids.videoInCart;
    this.getAccessButton = ids.getAccessButton;
    this.videoInCart = ids.videoInCart;
    this.buyRadioButton = ids.buyRadioButton;
    this.rentRadioButton = ids.rentRadioButton;
    this.completePurchaseButton = ids.completePurchaseButton;
    this.userInfoInputIds = ids.userInfoInputIds;
    this.costSummaryIds = ids.costSummaryIds;
  }

  //Action functions
  async fillAllUserInfo(cardName: string, cardCountry: string, cardState: string, zipCode: string) {
    await this.userInfoInputIds.cardNameInput.fill(cardName);
    await this.fillCountryField(cardCountry);
    await this.fillStateField(cardState);
    await this.userInfoInputIds.zipCodeInput.fill(zipCode);
  }

  async fillNameField(cardName: string) {
    await this.userInfoInputIds.cardNameInput.fill(cardName);
  }

  async fillCountryField(cardCountry: string) {
    await this.userInfoInputIds.cardCountryInput.click();
    const countryOption = this.userInfoInputIds.cardCountryOption(cardCountry);
    await countryOption.waitFor({ state: 'visible' });
    await countryOption.click();
  }

  async fillStateField(cardState: string) {
    await this.userInfoInputIds.cardStateInput.click();
    const stateOption = this.userInfoInputIds.cardStateOption(cardState);
    await stateOption.waitFor({ state: 'visible' });
    await stateOption.click();
  }

    async fillZipCodeField(zipCode: string) {
    await this.userInfoInputIds.zipCodeInput.fill(zipCode);
  }

  async completePurchase() {
    await expect(this.completePurchaseButton).toBeVisible();
    await expect(this.completePurchaseButton).toBeEnabled();
    await this.completePurchaseButton.click();
  }

  //Assert functions
  async assertNameFieldValue(expectedValue: string) {
    const actualValue = await this.userInfoInputIds.cardNameInput.inputValue();
    expect(actualValue).toBe(expectedValue);
  }
  
  async assertCountryFieldValue(expectedValue: string) {
    await expect(this.userInfoInputIds.cardCountryInput).toHaveValue(expectedValue);
  }

  async assertStateFieldValue(expectedValue: string) {
    await expect(this.userInfoInputIds.cardStateInput).toHaveValue(expectedValue);
  }

    async assertZipCodeFieldValue(expectedValue: string) {
        const actualValue = await this.userInfoInputIds.zipCodeInput.inputValue();
        expect(actualValue).toBe(expectedValue);
    }

    async assertCostSummaryValues(expectedSubtotal: string, expectedServiceCharge: string, expectedSalesTax: string, expectedTotalDue: string) {
        const actualSubtotal = await this.costSummaryIds.subtotal.textContent();
        const actualServiceCharge = await this.costSummaryIds.serviceCharge.textContent();
        const actualSalesTax = await this.costSummaryIds.salesTax.textContent();
        const actualTotalDue = await this.costSummaryIds.totalDue.textContent();
        expect(actualSubtotal).toBe(expectedSubtotal);
        expect(actualServiceCharge).toBe(expectedServiceCharge);
        expect(actualSalesTax).toBe(expectedSalesTax);
        expect(actualTotalDue).toBe(expectedTotalDue);
    }
}