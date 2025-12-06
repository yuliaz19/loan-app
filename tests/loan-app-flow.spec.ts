import { test, expect } from "@playwright/test";
import { LoanAppPage } from "./Pages/loan-app-page";

let loanPage: LoanAppPage;

test.beforeEach(async ({ page }) => {
  const amountValue: string = "42.8";
  const amountResponse = { paymentAmountMonthly: amountValue };

  await page.route("**/api/loan-calc?amount=500&period=12", async (route) => {
    await route.fulfill({
      json: amountResponse,
      // status: 200 by default
      // status: 400 in case of error
    });
  });

  loanPage = new LoanAppPage(page);
  await loanPage.open();
});

test("verify default flow with mock", async ({ page }) => {
  const amountValue: string = "42.8";
  await expect(loanPage.monthlyPayment).toBeVisible();
  const textContentElement = await loanPage.monthlyPayment.textContent();
  console.log(textContentElement);
  const monthlyValue = textContentElement?.replace("€", "").trim() ?? "";
  expect(monthlyValue).toBe(amountValue);
});

test("verify validation error for amount field", async ({ page }) => {
  await expect(loanPage.monthlyPayment).toBeVisible();

  await page.route("**/api/loan-calc?amount=0&period=12", async (route) => {
    await route.fulfill({
      status: 400,
    });
  });

  await loanPage.fillAmountField("0");
  await expect(loanPage.errorField).toBeVisible();
  await loanPage.fillAmountField("500");
  await expect(loanPage.errorField).toBeHidden();
});
