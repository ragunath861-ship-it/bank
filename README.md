# ParaBank BDD Test Automation Framework

## 📋 Overview

This is a **production-ready, scalable end-to-end test automation framework** for the ParaBank banking application. It follows industry best practices and implements:

- ✅ **Page Object Model (POM)** - Maintainable and reusable test components
- ✅ **BDD with Cucumber/Gherkin** - Business-readable test scenarios
- ✅ **Playwright** - Fast, reliable cross-browser automation
- ✅ **Multi-environment support** - QA, UAT configurations
- ✅ **Parallel execution** - 4 workers for faster test runs
- ✅ **Dynamic test data** - No hardcoded values
- ✅ **Comprehensive logging** - Detailed execution traces
- ✅ **Screenshot capture** - On failure and critical steps
- ✅ **CI/CD integration** - Azure DevOps ready
- ✅ **HTML reporting** - Beautiful test reports

## 📁 Project Structure

```
BDD-prompt/
├── src/
│   ├── config/
│   │   └── config.js              # Environment configuration
│   ├── pageObjects/
│   │   ├── BasePage.js            # Base page with common methods
│   │   ├── LoginPage.js           # Login page object
│   │   ├── DashboardPage.js       # Dashboard page object
│   │   ├── TransferPage.js        # Transfer page object
│   │   ├── BillPayPage.js         # Bill pay page object
│   │   └── RegisterPage.js        # Registration page object
│   ├── steps/
│   │   ├── 01_login.steps.js      # Login step definitions
│   │   ├── 02_dashboard.steps.js  # Dashboard step definitions
│   │   └── 03_transfer.steps.js   # Transfer step definitions
│   ├── features/
│   │   ├── 01_Login.feature       # Login feature (Smoke Suite)
│   │   ├── 02_Registration.feature # Registration feature (UI Suite)
│   │   ├── 03_Dashboard.feature   # Dashboard feature (Core Suite)
│   │   ├── 04_Transfer.feature    # Transfer feature (Core Suite)
│   │   └── 05_BillPay.feature     # Bill Pay feature (Core Suite)
│   ├── hooks/
│   │   └── hooks.js               # Before/After lifecycle hooks
│   ├── utils/
│   │   ├── logger.js              # Logging utility
│   │   ├── screenshot.js          # Screenshot capture
│   │   ├── wait.js                # Wait strategies
│   │   ├── assertions.js          # Meaningful assertions
│   │   └── reportGenerator.js     # Report generation
│   ├── testData/
│   │   ├── testDataFactory.js     # Dynamic test data generation
│   │   └── testDataConfig.js      # Test data configuration
│   └── api/
│       ├── specs/                 # API test specifications
│       └── utils/                 # API utilities
├── test-results/                  # Test execution results
├── cucumber-report/               # HTML reports
├── ci-cd/
│   └── azure-pipelines.yml        # Azure DevOps pipeline
├── .env                           # Environment variables
├── .env.qa                        # QA environment config
├── .env.uat                       # UAT environment config
├── cucumber.js                    # Cucumber configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

1. **Clone or navigate to the project**
```bash
cd BDD-prompt
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install
```

### Running Tests

#### Run all tests
```bash
npm test
```

#### Run Smoke Suite only
```bash
npm run test:smoke
```

#### Run UI Suite only
```bash
npm run test:ui
```

#### Run Core Functionality Suite only
```bash
npm run test:core
```

#### Run in specific environment
```bash
ENVIRONMENT=qa npm test      # QA environment
ENVIRONMENT=uat npm test     # UAT environment
```

#### Run tests in parallel (4 workers)
```bash
npm run test:parallel
```

#### Run with debugging
```bash
npm run test:debug
```

### Generate Reports

```bash
npm run report
```

HTML report will be generated at: `./cucumber-report/report.html`

## 🏷️ Test Classification

### Smoke Suite (@smoke)
**Quick validation of critical functionality**
- Test IDs: BANK_LOGIN_001 to BANK_LOGIN_006
- Login validation
- Core navigation
- Basic dashboard access

### UI Suite (@ui)
**User interface and validation tests**
- Test IDs: BANK_REG_001 to BANK_REG_006
- Registration form validation
- Field visibility and functionality
- Input validation
- Error message display

### Core Functionality Suite (@core)
**Business process workflows**
- Test IDs: BANK_DASH_001 to BANK_DASH_007 (Dashboard)
- Test IDs: BANK_TRN_001 to BANK_TRN_007 (Transfer)
- Test IDs: BANK_BP_001 to BANK_BP_007 (Bill Pay)
- Account management
- Fund transfers
- Bill payments
- Account balance verification

## 📊 Test IDs and Naming Convention

Each test follows the pattern: `[MODULE_FEATURE-ID] Description`

Examples:
- `[BANK_LOGIN_001]` Valid user login
- `[BANK_REG_002]` Registration with missing fields
- `[BANK_DASH_003]` Dashboard shows correct balances
- `[BANK_TRN_005]` Transfer with zero amount error
- `[BANK_BP_007]` Bill pay with insufficient funds

## 🔧 Test Data Management

### Dynamic Test Data
Test data is generated dynamically using the **TestDataFactory**:

```javascript
import { 
  generateUsername, 
  generatePassword,
  generateUserData,
  generateTransferData 
} from '../testData/testDataFactory.js';

const user = generateUserData();  // Generates random user
const transfer = generateTransferData('13344', '13645');  // Random amount
```

### Configuration-Based Data
Environment-specific test data:

```javascript
import { testUsers, testAccounts } from '../testData/testDataConfig.js';

const user = testUsers['qa'].validUser;
const account = testAccounts['qa'].fromAccount;
```

### No Hardcoded Values
✅ All credentials, accounts, amounts are from configuration or generated dynamically
❌ Never hardcoded in step definitions or tests

## 📸 Screenshot Capture

Screenshots are automatically captured:
- ✅ On test failure
- ✅ After critical steps (implemented in scenarios)
- ✅ Full page screenshots
- ✅ Attached to test reports

## 🔄 Parallel Execution

Run tests in parallel with 4 workers:

```bash
npm run test:parallel
```

In Azure DevOps pipeline, tests run automatically in parallel:
- QA environment: 4 parallel workers
- UAT environment: 4 parallel workers

## 🐛 Retry Mechanism

Flaky tests are automatically retried:
- Max attempts: 3
- Delay between retries: 1 second
- Tag `@flaky` applies retry logic

```bash
# Run specific flaky tests with retries
npm run test -- --tags "@flaky"
```

## 🔐 Wait Strategies

Resilient wait mechanisms prevent flaky tests:

```javascript
await waitForElementVisible(page, selector);      // Waits for element visibility
await waitForElementEnabled(page, selector);      // Waits for enabled state
await waitForElementWithText(page, selector, text); // Waits for text content
await waitForNavigation(page, action);            // Waits for page navigation
await waitForAPIResponse(page, urlPattern);       // Waits for API response
```

## 📝 Meaningful Assertions

All assertions provide clear messages:

```javascript
await assertElementVisible(page, selector, 'Login button should be visible');
await assertElementContainsText(page, selector, 'Success', 'Success message required');
await assertPageURL(page, '/dashboard', 'Should navigate to dashboard');
await assertElementCount(page, 'tr', 3, 'Should have 3 accounts');
```

## 🌍 Environment Configuration

### QA Environment (.env.qa)
- URL: https://parabank.parasoft.com
- Headless: true
- Retries: 1
- Videos: disabled

### UAT Environment (.env.uat)
- URL: https://parabank.parasoft.com
- Headless: true
- Retries: 2
- Videos: enabled
- Slowmo: 500ms

## 📊 Reports

### HTML Report
Beautiful, detailed HTML report generated automatically:
- Test statistics (pass/fail/skip)
- Feature-wise breakdown
- Scenario status
- Execution timestamp
- Pass rate percentage

Located at: `./cucumber-report/report.html`

### JSON Report
Machine-readable JSON report for integration:

Located at: `./test-results/cucumber-report.json`

### Logs
Detailed execution logs for debugging:

Located at: `./test-results/logs/combined.log`

## 🔄 CI/CD Integration

### Azure DevOps Pipeline
Pipeline file: `ci-cd/azure-pipelines.yml`

**Stages:**
1. **Setup** - Install dependencies and Playwright
2. **Lint** - Code quality checks
3. **Test QA** - Run tests in QA environment (parallel)
4. **Test UAT** - Run tests in UAT environment (parallel)
5. **Smoke Suite** - Quick validation tests
6. **Report** - Generate consolidated reports

**To use the pipeline:**
1. Copy `azure-pipelines.yml` to your repository root
2. Create Azure DevOps pipeline pointing to this file
3. Configure pipeline variables if needed

## 🛠️ Utilities

### Logger
Structured logging with Winston:

```javascript
import logger from '../utils/logger.js';

logger.info('Test started');
logger.warn('Element not immediately visible, retrying');
logger.error('Test failed: timeout waiting for element');
```

### Wait Utilities
Resilient wait strategies:

```javascript
import { waitForElementVisible, retryOperation } from '../utils/wait.js';

await waitForElementVisible(page, '.login-button');
await retryOperation(() => element.click(), 3, 1000);
```

### Assertions
Meaningful, reusable assertions:

```javascript
import { assertElementVisible, assertPageURL } from '../utils/assertions.js';

await assertElementVisible(page, '.dashboard');
await assertPageURL(page, '/dashboard');
```

## 🐛 Troubleshooting

### Browser won't close
- Check `After` hook in `hooks.js`
- Ensure `browser.close()` is called even on failure

### Tests timeout
- Increase timeout in `.env` file: `DEFAULT_TIMEOUT=60000`
- Check network connectivity to https://parabank.parasoft.com
- Verify test user credentials

### Flaky test failures
- Add `@flaky` tag to retry failed scenarios
- Increase `retryDelay` in `testDataConfig.js`
- Use explicit waits instead of `sleep()`

### Screenshots not captured
- Verify `./test-results/screenshots` directory exists
- Check file permissions
- Review logs for errors

## 📈 Performance Tips

1. **Use parallel execution** - Speeds up test suite significantly
2. **Proper waits** - Use Playwright waits, not `sleep()`
3. **Reuse browser** - Leverage page context for multiple tests
4. **Minimal retries** - Only retry flaky operations
5. **Efficient selectors** - Use stable, unique selectors

## 🔐 Security

✅ No hardcoded credentials
✅ Credentials from `.env` files (git-ignored)
✅ Credentials from environment variables in CI/CD
✅ Secure test data generation
✅ Sensitive data not logged

## 📚 Further Reading

- [Playwright Documentation](https://playwright.dev)
- [Cucumber/Gherkin Guide](https://cucumber.io)
- [Page Object Model Pattern](https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

## 🤝 Contributing

Follow these guidelines:
1. Use POM for new page objects
2. Create feature files with proper tags
3. Follow naming convention: `[MODULE_FEATURE-ID] Description`
4. Add meaningful assertions, not just element checks
5. Use dynamic test data, never hardcode values
6. Update documentation for new features

## 📄 License

MIT

## ✉️ Support

For issues and questions:
1. Check logs in `./test-results/logs/`
2. Review test output in HTML report
3. Check step definition implementations
4. Verify selectors are still valid

---

**Happy Testing! 🎉**
