# Para Bank Test Automation Framework

A comprehensive E2E test automation framework for Para Bank application using Playwright with TypeScript, following Page Object Model design pattern.

## Project Structure

```
parabank-test-automation/
├── src/
│   ├── pages/              # Page Object Model classes
│   │   ├── BasePage.ts     # Base page with common functionality
│   │   ├── RegistrationPage.ts
│   │   ├── LoginPage.ts
│   │   ├── HomePage.ts
│   │   ├── OpenAccountPage.ts
│   │   ├── AccountsOverviewPage.ts
│   │   ├── TransferFundsPage.ts
│   │   └── BillPayPage.ts
│   ├── utils/              # Utility classes
│   │   ├── TestDataGenerator.ts
│   │   └── ApiClient.ts
│   └── types/              # TypeScript interfaces
│       └── User.ts
├── tests/
│   └── e2e/                # E2E test specifications
│       └── parabank.spec.ts
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

## Features

- **Page Object Model**: Clean separation of page logic and test logic
- **TypeScript**: Type safety and better IDE support
- **Random Test Data**: Unique user generation for each test run
- **Serial Test Execution**: UI test runs first, followed by API test
- **API Testing**: REST API validation with JSON response verification
- **Comprehensive Reporting**: HTML and JSON reports
- **Headed Mode**: Tests run in headed mode by default for better visibility

## Test Scenarios Covered

### UI Test - Para bank Fund Transfer and Bill Pay
1. Navigate to Para bank application
2. Create a new user with randomly generated unique username
3. Logout and login with created user credentials
4. Verify global navigation menu functionality
5. Create a Savings account and capture account number
6. Validate Accounts overview page balance details
7. Transfer funds from newly created account to another account
8. Pay bills using created account

### API Test - Search Transactions by Amount
9. Search transactions by amount using Find Transactions API
10. Validate JSON response structure and data
11. Verify transaction details match bill payment operations

## Installation

```bash
npm install
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in headless mode
npx playwright test --headed=false


# Debug tests
npm run test:debug

# Run specific test
npx playwright test tests/e2e/parabank.spec.ts
```

## View Reports

```bash
npm run report
```

## Key Design Principles

- **Modularity**: Each page has its own class with specific responsibilities
- **Reusability**: Common functionality abstracted in BasePage
- **Readability**: Clear method names and proper TypeScript typing
- **Maintainability**: Centralized locators and test data generation
- **Scalability**: Easy to add new pages and test scenarios
- **Sequential Execution**: Tests run serially to maintain data dependencies

## Configuration

The framework is configured to:
- Run tests against https://parabank.parasoft.com
- Generate unique usernames using timestamp and random numbers
- Run in headed mode by default
- Capture screenshots on failure
- Record videos on failure
- Generate trace files for debugging
- Execute tests serially to maintain state between UI and API tests

## Jenkins CI/CD Integration

This framework is integrated with Jenkins for automated test execution.

### Setup Jenkins Pipeline
1. Follow the instructions in [jenkins-setup.md](jenkins-setup.md)
2. The `Jenkinsfile` contains the complete pipeline configuration
3. Tests automatically run in headless mode in CI environment

### Trigger Test Execution
- **Manual**: Click "Build Now" in Jenkins job
- **Automatic**: Configure SCM polling or webhooks
- **Scheduled**: Set up periodic builds in Jenkins

### View Results
- HTML reports published automatically after each build
- Screenshots and videos archived for failed tests
- Access reports from Jenkins build page

## Notes

- UI test creates user, performs transactions, and stores account ID and bill amount
- API test uses the data from UI test to validate transactions
- Tests must run in order: UI test first, then API test
- Tests run in headless mode when CI environment variable is set
