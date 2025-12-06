import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class OpenAccountPage extends BasePage {
  private readonly accountTypeSelect: Locator;
  private readonly fromAccountSelect: Locator;
  private readonly openAccountButton: Locator;
  private readonly accountOpenedMessage: Locator;
  private readonly newAccountNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.accountTypeSelect = page.locator('select[id="type"]');
    this.fromAccountSelect = page.locator('select[id="fromAccountId"]');
    this.openAccountButton = page.locator('input[value="Open New Account"]');
    this.accountOpenedMessage = page.locator('h1:has-text("Account Opened!")');
    this.newAccountNumber = page.locator('#newAccountId');
  }

  async openSavingsAccount(): Promise<string> {
    await this.accountTypeSelect.selectOption('SAVINGS');
    await this.fromAccountSelect.locator('option').first().waitFor({ state: 'attached' });
    await this.clickElement(this.openAccountButton);
    await this.waitForElement(this.accountOpenedMessage);
    return await this.getText(this.newAccountNumber);
  }

  async isAccountCreated(): Promise<boolean> {
    return await this.accountOpenedMessage.isVisible();
  }

  async getNewAccountNumber(): Promise<string> {
    return await this.getText(this.newAccountNumber);
  }
}