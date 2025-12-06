import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Account } from '../types/User';

export class AccountsOverviewPage extends BasePage {
  private readonly accountsTable: Locator;
  private readonly totalBalance: Locator;

  constructor(page: Page) {
    super(page);
    this.accountsTable = page.locator('#accountTable');
    this.totalBalance = page.locator('#accountTable td b').nth(1);
  }

  async getAccountDetails(): Promise<Account[]> {
    const accounts: Account[] = [];
    const rows = await this.accountsTable.locator('tbody tr').all();

    for (const row of rows) {
      const cells = await row.locator('td').all();
      if (cells.length >= 2) {
        const accountId = await cells[0].textContent() || '';
        const balance = await cells[1].textContent() || '';
        
        accounts.push({ accountId, balance });
      }
    }
    return accounts;
  }

  async isBalanceDisplayed(): Promise<boolean> {
    await this.totalBalance.waitFor({ state: 'visible', timeout: 10000 });
    return await this.totalBalance.isVisible();
  }
}