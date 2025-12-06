import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransferFundsPage extends BasePage {
  private readonly amountInput: Locator;
  private readonly fromAccountSelect: Locator;
  private readonly toAccountSelect: Locator;
  private readonly transferButton: Locator;
  private readonly transferCompleteMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.amountInput = page.locator('input[id="amount"]');
    this.fromAccountSelect = page.locator('select[id="fromAccountId"]');
    this.toAccountSelect = page.locator('select[id="toAccountId"]');
    this.transferButton = page.locator('input[value="Transfer"]');
    this.transferCompleteMessage = page.locator('h1:has-text("Transfer Complete!")');
  }

  async transferFunds(amount: string, fromAccount: string, toAccount: string): Promise<void> {
    await this.fillInput(this.amountInput, amount);
    await this.fromAccountSelect.selectOption(fromAccount);
    await this.toAccountSelect.selectOption(toAccount);
    await this.clickElement(this.transferButton);
  }

  async isTransferComplete(): Promise<boolean> {
    await this.waitForElement(this.transferCompleteMessage);
    return await this.transferCompleteMessage.isVisible();
  }
}