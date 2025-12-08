import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly addressInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly phoneInput: Locator;
  private readonly ssnInput: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly registerButton: Locator;
  private readonly registerLink: Locator;
  private readonly title: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('input[name="customer.firstName"]');
    this.lastNameInput = page.locator('input[name="customer.lastName"]');
    this.addressInput = page.locator('input[name="customer.address.street"]');
    this.cityInput = page.locator('input[name="customer.address.city"]');
    this.stateInput = page.locator('input[name="customer.address.state"]');
    this.zipCodeInput = page.locator('input[name="customer.address.zipCode"]');
    this.phoneInput = page.locator('input[name="customer.phoneNumber"]');
    this.ssnInput = page.locator('input[name="customer.ssn"]');
    this.usernameInput = page.locator('input[name="customer.username"]');
    this.passwordInput = page.locator('input[name="customer.password"]');
    this.confirmPasswordInput = page.locator('input[name="repeatedPassword"]');
    this.registerButton = page.locator('input[value="Register"]');
    this.registerLink = page.locator('a[href="register.htm"]');
    this.title = page.locator('h1.title');
  }

  async navigateToRegistration(): Promise<void> {
    await this.clickElement(this.registerLink);
  }

  async registerUser(): Promise<void> {
    await this.fillInput(this.firstNameInput, this.testUser.firstName);
    await this.fillInput(this.lastNameInput, this.testUser.lastName);
    await this.fillInput(this.addressInput, this.testUser.address);
    await this.fillInput(this.cityInput, this.testUser.city);
    await this.fillInput(this.stateInput, this.testUser.state);
    await this.fillInput(this.zipCodeInput, this.testUser.zipCode);
    await this.fillInput(this.phoneInput, this.testUser.phoneNumber);
    await this.fillInput(this.ssnInput, this.testUser.ssn);
    await this.fillInput(this.usernameInput, this.testUser.username);
    await this.fillInput(this.passwordInput, this.testUser.password);
    await this.fillInput(this.confirmPasswordInput, this.testUser.password);
    await this.clickElement(this.registerButton);
  }

  async isRegistrationSuccessful(): Promise<boolean> {
    return await this.title.isVisible();
  }
}