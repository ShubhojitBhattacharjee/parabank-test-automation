import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class BillPayPage extends BasePage {
  private readonly payeeNameInput: Locator;
  private readonly addressInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly phoneInput: Locator;
  private readonly accountInput: Locator;
  private readonly verifyAccountInput: Locator;
  private readonly amountInput: Locator;
  private readonly fromAccountSelect: Locator;
  private readonly sendPaymentButton: Locator;
  private readonly billPayCompleteMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.payeeNameInput = page.locator('input[name="payee.name"]');
    this.addressInput = page.locator('input[name="payee.address.street"]');
    this.cityInput = page.locator('input[name="payee.address.city"]');
    this.stateInput = page.locator('input[name="payee.address.state"]');
    this.zipCodeInput = page.locator('input[name="payee.address.zipCode"]');
    this.phoneInput = page.locator('input[name="payee.phoneNumber"]');
    this.accountInput = page.locator('input[name="payee.accountNumber"]');
    this.verifyAccountInput = page.locator('input[name="verifyAccount"]');
    this.amountInput = page.locator('input[name="amount"]');
    this.fromAccountSelect = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[value="Send Payment"]');
    this.billPayCompleteMessage = page.locator('h1:has-text("Bill Payment Complete")');
  }

  async payBill(amount: string, fromAccount: string): Promise<void> {
    await this.fillInput(this.payeeNameInput, 'Test Payee');
    await this.fillInput(this.addressInput, '123 Test St');
    await this.fillInput(this.cityInput, 'Test City');
    await this.fillInput(this.stateInput, 'Test State');
    await this.fillInput(this.zipCodeInput, '12345');
    await this.fillInput(this.phoneInput, '555-123-4567');
    await this.fillInput(this.accountInput, '12345');
    await this.fillInput(this.verifyAccountInput, '12345');
    await this.fillInput(this.amountInput, amount);
    await this.fromAccountSelect.selectOption(fromAccount);
    await this.sendPaymentButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    await this.sendPaymentButton.click();
  }

  async isBillPaymentComplete(): Promise<boolean> {
    await this.waitForElement(this.billPayCompleteMessage);
    return await this.billPayCompleteMessage.isVisible();
  }
}