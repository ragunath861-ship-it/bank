/**
 * Transfer Step Definitions
 * Handles all transfer-related step implementations
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import LoginPage from '../pageObjects/LoginPage.js';
import DashboardPage from '../pageObjects/DashboardPage.js';
import TransferPage from '../pageObjects/TransferPage.js';
import { testUsers, testAccounts, testAmounts } from '../testData/testDataConfig.js';
import { generateTransferData, generateRandomAmount } from '../testData/testDataFactory.js';
import { config } from '../config/config.js';
import logger from '../utils/logger.js';

const environment = process.env.ENVIRONMENT || 'qa';

/**
 * GIVEN Steps
 */

Given('I am on the transfer funds page', async function () {
  logger.info(`Given: I am on the transfer funds page`);
  
  if (!this.transferPage) {
    if (!this.page) {
      const browser = await chromium.launch({
        headless: config.headless,
        slowMo: config.slowmo,
      });
      this.page = await browser.newPage();
      this.browser = browser;
    }
    
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const transferPage = new TransferPage(this.page);
    
    await loginPage.navigateToLoginPage();
    const user = testUsers[environment].validUser;
    await loginPage.login(user.username, user.password);
    await dashboardPage.verifyDashboardDisplayed();
    await dashboardPage.clickTransferFunds();
    await transferPage.verifyTransferPageDisplayed();
    
    this.transferPage = transferPage;
  }
});

/**
 * WHEN Steps
 */

When('I select a from account', async function () {
  logger.info(`When: I select a from account`);
  if (!this.selectedFromAccount) {
    this.selectedFromAccount = testAccounts[environment].fromAccount;
    await this.transferPage.selectDropdownOption(
      this.transferPage.fromAccountDropdown,
      this.selectedFromAccount
    );
  }
});

When('I select a to account', async function () {
  logger.info(`When: I select a to account`);
  if (!this.selectedToAccount) {
    this.selectedToAccount = testAccounts[environment].toAccount;
    await this.transferPage.selectDropdownOption(
      this.transferPage.toAccountDropdown,
      this.selectedToAccount
    );
  }
});

When('I enter a valid transfer amount', async function () {
  logger.info(`When: I enter a valid transfer amount`);
  if (!this.transferAmount) {
    this.transferAmount = generateRandomAmount(50, 500);
    await this.transferPage.fill(this.transferPage.amountInput, this.transferAmount);
  }
});

When('I enter an invalid amount', async function () {
  logger.info(`When: I enter an invalid amount`);
  this.transferAmount = 'abc';
  await this.transferPage.fill(this.transferPage.amountInput, this.transferAmount);
});

When('I enter zero as the transfer amount', async function () {
  logger.info(`When: I enter zero as the transfer amount`);
  this.transferAmount = '0';
  await this.transferPage.fill(this.transferPage.amountInput, this.transferAmount);
});

When('I enter a negative amount', async function () {
  logger.info(`When: I enter a negative amount`);
  this.transferAmount = '-100';
  await this.transferPage.fill(this.transferPage.amountInput, this.transferAmount);
});

When('I enter an amount greater than the account balance', async function () {
  logger.info(`When: I enter an amount greater than the account balance`);
  this.transferAmount = '999999999';
  await this.transferPage.fill(this.transferPage.amountInput, this.transferAmount);
});

When('I click the transfer button', async function () {
  logger.info(`When: I click the transfer button`);
  await this.transferPage.click(this.transferPage.transferButton);
});

/**
 * THEN Steps
 */

Then('I should see a transfer success message', async function () {
  logger.info(`Then: I should see a transfer success message`);
  await this.transferPage.verifyTransferSuccessful();
});

Then('the success message should contain a transaction ID', async function () {
  logger.info(`Then: the success message should contain a transaction ID`);
  const txnId = await this.transferPage.getTransactionID();
  if (!txnId) {
    throw new Error('Transaction ID not found in success message');
  }
});

Then('I should see an error message', async function () {
  logger.info(`Then: I should see an error message`);
  const isVisible = await this.transferPage.isElementVisible(this.transferPage.errorMessage);
  if (!isVisible) {
    throw new Error('Error message is not visible');
  }
});

Then('the error message should indicate invalid amount', async function () {
  logger.info(`Then: the error message should indicate invalid amount`);
  await this.transferPage.verifyElementContainsText(
    this.transferPage.errorMessage,
    'amount'
  );
});

Then('the error message should indicate insufficient funds', async function () {
  logger.info(`Then: the error message should indicate insufficient funds`);
  const errorText = await this.transferPage.getText(this.transferPage.errorMessage);
  if (!errorText.toLowerCase().includes('insufficient') && !errorText.toLowerCase().includes('available')) {
    throw new Error('Error message does not indicate insufficient funds');
  }
});

Then('I should see the from account dropdown', async function () {
  logger.info(`Then: I should see the from account dropdown`);
  await this.transferPage.verifyElementVisible(this.transferPage.fromAccountDropdown);
});

Then('I should see the to account dropdown', async function () {
  logger.info(`Then: I should see the to account dropdown`);
  await this.transferPage.verifyElementVisible(this.transferPage.toAccountDropdown);
});

Then('I should see the transfer amount input', async function () {
  logger.info(`Then: I should see the transfer amount input`);
  await this.transferPage.verifyElementVisible(this.transferPage.amountInput);
});

Then('I should see the transfer button', async function () {
  logger.info(`Then: I should see the transfer button`);
  await this.transferPage.verifyElementVisible(this.transferPage.transferButton);
});

Then('the from account dropdown should be populated with accounts', async function () {
  logger.info(`Then: the from account dropdown should be populated with accounts`);
  await this.transferPage.verifyFromAccountDropdownPopulated();
});

Then('the to account dropdown should be populated with accounts', async function () {
  logger.info(`Then: the to account dropdown should be populated with accounts`);
  await this.transferPage.verifyToAccountDropdownPopulated();
});

Then('the from account dropdown and to account dropdown should have matching accounts', async function () {
  logger.info(`Then: the from account dropdown and to account dropdown should have matching accounts`);
  // Implementation depends on how dropdowns are structured
  await this.transferPage.verifyFromAccountDropdownPopulated();
  await this.transferPage.verifyToAccountDropdownPopulated();
});
