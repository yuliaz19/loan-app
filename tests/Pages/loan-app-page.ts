import { Locator, Page } from "@playwright/test";

export class LoanAppPage {
  readonly URL = "http://localhost:3000";
  readonly page: Page;
  readonly amountField: Locator;
  readonly amountFieldSlider: Locator;
  readonly periodField: Locator;
  readonly periodFieldSlider: Locator;
  readonly applyButton: Locator;
  readonly imageButton1: Locator;
  readonly imageButton2: Locator;
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly continueButton: Locator;
  readonly errorField: Locator;
  readonly fullNameField: Locator;
  readonly languageField: Locator;
  readonly decisionContinueButton: Locator;
  readonly successOkButton: Locator;
  readonly monthlyPayment: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountField = page.getByTestId(
      "id-small-loan-calculator-field-amount",
    );
    this.amountFieldSlider = page.getByTestId(
      "id-small-loan-calculator-field-amount-slider",
    );
    this.periodField = page.getByTestId(
      "ib-small-loan-calculator-field-period",
    );
    this.periodFieldSlider = page.getByTestId(
      "ib-small-loan-calculator-field-period-slider",
    );
    this.applyButton = page.getByTestId("id-small-loan-calculator-field-apply");
    this.imageButton1 = page.getByTestId("id-image-element-button-image-1");
    this.imageButton2 = page.getByTestId("id-image-element-button-image-2");
    this.usernameField = page.getByTestId("login-popup-username-input");
    this.passwordField = page.getByTestId("login-popup-password-input");
    this.continueButton = page.getByTestId("login-popup-continue-button");
    this.errorField = page.getByTestId("id-small-loan-calculator-field-error");
    this.fullNameField = page.getByTestId("final-page-full-name");
    this.languageField = page.getByTestId("final-page-communication-language");
    this.decisionContinueButton = page.getByTestId(
      "final-page-continue-button",
    );
    this.successOkButton = page.getByTestId("final-page-success-ok-button");
    this.monthlyPayment = page.getByTestId(
      "ib-small-loan-calculator-field-monthlyPayment",
    );
  }

  async open() {
    await this.page.goto(this.URL);
  }

  async checkApplyforLoanButtons(imageButton: Locator) {
    await imageButton.scrollIntoViewIfNeeded();
    await imageButton.click();
  }

  async applyNowForLoan() {
    await this.applyButton.click();
  }

  async login(username: string, password: string) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.continueButton.click();
  }

  async completeLoanDecision() {
    await this.decisionContinueButton.click();
  }

  async confirmSuccessDecision() {
    await this.successOkButton.click();
  }

  async fillAmountField(amount: string) {
    await this.amountField.fill(amount);
  }
}
