import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../../src/pages/RegistrationPage';
import { LoginPage } from '../../src/pages/LoginPage';
import { HomePage } from '../../src/pages/HomePage';
import { OpenAccountPage } from '../../src/pages/OpenAccountPage';
import { AccountsOverviewPage } from '../../src/pages/AccountsOverviewPage';
import { TransferFundsPage } from '../../src/pages/TransferFundsPage';
import { BillPayPage } from '../../src/pages/BillPayPage';
import { TestDataGenerator } from '../../src/utils/TestDataGenerator';
import { User } from '../../src/types/User';
import { ApiClient } from '../../src/utils/ApiClient';

test.describe.serial('Para Bank Tests', () => {
  let registrationPage: RegistrationPage;
  let loginPage: LoginPage;
  let homePage: HomePage;
  let openAccountPage: OpenAccountPage;
  let accountsOverviewPage: AccountsOverviewPage;
  let transferFundsPage: TransferFundsPage;
  let billPayPage: BillPayPage;
  let testUser: User;
  let savingsAccountId: string;
  let billAmount: string;

  test('Para bank Fund Transfer and Bill Pay', async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    openAccountPage = new OpenAccountPage(page);
    accountsOverviewPage = new AccountsOverviewPage(page);
    transferFundsPage = new TransferFundsPage(page);
    billPayPage = new BillPayPage(page);
    testUser = TestDataGenerator.generateRandomUser();

    // Navigate to Para bank application
    await page.goto('/');
    // Step 1: Navigate to Para bank application
    await expect(page).toHaveTitle(/ParaBank/);

    // Step 2: Create a new user from user registration page
    await registrationPage.navigateToRegistration();
    await registrationPage.registerUser(testUser);
    expect(await registrationPage.isRegistrationSuccessful()).toBeTruthy();

    // Logout after registration
    await loginPage.logout();

    // Step 3: Login to the application with the user created in step 2
    await loginPage.login(testUser.username, testUser.password);
    expect(await loginPage.isLoggedIn()).toBeTruthy();

    // Step 4: Verify if the Global navigation menu in home page is working as expected
    expect(await homePage.isNavigationMenuVisible()).toBeTruthy();

    // Step 5: Create a Savings account from "Open New Account Page" and capture the account number
    await homePage.navigateToOpenAccount();
    savingsAccountId = await openAccountPage.openSavingsAccount();
    expect(await openAccountPage.isAccountCreated()).toBeTruthy();
    expect(savingsAccountId).toBeTruthy();

    // Step 6: Validate if Accounts overview page is displaying the balance details as expected
    await homePage.navigateToAccountsOverview();
    expect(await accountsOverviewPage.isBalanceDisplayed()).toBeTruthy();
    const accounts = await accountsOverviewPage.getAccountDetails();
    expect(accounts.length).toBeGreaterThan(1);
    
    // Find the savings account from the accounts list
    let savingsAccount;
    for (let i = 0; i < accounts.length; i++) {
      if (accounts[i].accountId === savingsAccountId) {
        savingsAccount = accounts[i];
        break;
      }
    }
    expect(savingsAccount).toBeDefined();
    expect(savingsAccount?.balance).toBeTruthy();

    // Step 7: Transfer funds from account created in step 5 to another account
    // Find another account that is not the savings account
    let toAccount;
    for (let i = 0; i < accounts.length; i++) {
      if (accounts[i].accountId !== savingsAccountId) {
        toAccount = accounts[i];
        break;
      }
    }
    expect(toAccount).toBeDefined();
    
    await homePage.navigateToTransferFunds();
    const transferAmount = TestDataGenerator.generateRandomAmount();
    await transferFundsPage.transferFunds(transferAmount, savingsAccountId, toAccount!.accountId);
    expect(await transferFundsPage.isTransferComplete()).toBeTruthy();

    // Step 8: Pay the bill with account created in step 5
    await homePage.navigateToBillPay();
    billAmount = TestDataGenerator.generateRandomAmount();
    await billPayPage.payBill(billAmount, savingsAccountId);
    expect(await billPayPage.isBillPaymentComplete()).toBeTruthy();
  });

  test('API Test - Search transactions by amount', async ({ request }) => {
    // Step 9: API Test - Search transactions by amount and validate JSON response
    const apiClient = new ApiClient(request);
    const transactions = await apiClient.findTransactionsByAmount(savingsAccountId, billAmount);
    
    expect(transactions).toBeDefined();
    expect(Array.isArray(transactions)).toBeTruthy();
    expect(transactions.length).toBeGreaterThan(0);
    
    // Find the bill payment transaction from the transactions list
    let billPaymentTransaction;
    for (let i = 0; i < transactions.length; i++) {
      if (transactions[i].amount === parseFloat(billAmount)) {
        billPaymentTransaction = transactions[i];
        break;
      }
    }
    expect(billPaymentTransaction).toBeDefined();
    expect(billPaymentTransaction.type).toBe('Debit');
    expect(billPaymentTransaction.accountId).toBe(parseInt(savingsAccountId));
  });
});