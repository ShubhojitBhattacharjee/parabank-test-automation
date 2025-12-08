import { Page, Locator } from '@playwright/test';
import { TestDataGenerator } from '../utils/TestDataGenerator';
import { User } from '../types/User';

export abstract class BasePage {
  protected page: Page;
  protected testUser: User;

  constructor(page: Page) {
    this.page = page;
    this.testUser = TestDataGenerator.generateRandomUser();
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async waitForElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fillInput(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }
}