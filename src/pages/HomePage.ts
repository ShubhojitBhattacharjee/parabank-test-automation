import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly openAccountLink: Locator;
  private readonly accountsOverviewLink: Locator;
  private readonly transferFundsLink: Locator;
  private readonly billPayLink: Locator;
  private readonly findTransactionsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.openAccountLink = page.locator('a[href*="openaccount.htm"]');
    this.accountsOverviewLink = page.locator('a[href*="overview.htm"]');
    this.transferFundsLink = page.locator('a[href*="transfer.htm"]');
    this.billPayLink = page.locator('a[href*="billpay.htm"]');
    this.findTransactionsLink = page.locator('a[href*="findtrans.htm"]');
  }

  async navigateToOpenAccount(): Promise<void> {
    await this.clickElement(this.openAccountLink);
  }

  async navigateToAccountsOverview(): Promise<void> {
    await this.clickElement(this.accountsOverviewLink);
  }

  async navigateToTransferFunds(): Promise<void> {
    await this.clickElement(this.transferFundsLink);
  }

  async navigateToBillPay(): Promise<void> {
    await this.clickElement(this.billPayLink);
  }

  async isNavigationMenuVisible(): Promise<boolean> {
    const menuItems = [
      this.openAccountLink,
      this.accountsOverviewLink,
      this.transferFundsLink,
      this.billPayLink,
      this.findTransactionsLink
    ];

    for (const item of menuItems) {
      if (!(await item.isVisible())) {
        return false;
      }
    }
    return true;
  }
}