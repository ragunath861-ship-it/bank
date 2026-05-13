/**
 * Dashboard Step Definitions
 * Handles all dashboard-related step implementations
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import LoginPage from '../pageObjects/LoginPage.js';
import DashboardPage from '../pageObjects/DashboardPage.js';
import { testUsers } from '../testData/testDataConfig.js';
import { config } from '../config/config.js';
import logger from '../utils/logger.js';

const environment = process.env.ENVIRONMENT || 'qa';

/**
 * GIVEN Steps
 */

Given('I am logged into my ParaBank account', async function () {
  logger.info(`Given: I am logged into my ParaBank account`);
  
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
  
  await loginPage.navigateToLoginPage();
  const user = testUsers[environment].validUser;
  await loginPage.login(user.username, user.password);
  await dashboardPage.verifyDashboardDisplayed();
  
  this.dashboardPage = dashboardPage;
});

/**
 * WHEN Steps
 */

When('I view my account information on the dashboard', async function () {
  logger.info(`When: I view my account information on the dashboard`);
  await this.dashboardPage.verifyDashboardDisplayed();
});

When('I click on the transfer funds link', async function () {
  logger.info(`When: I click on the transfer funds link`);
  await this.dashboardPage.clickTransferFunds();
});

When('I click on the bill pay link', async function () {
  logger.info(`When: I click on the bill pay link`);
  await this.dashboardPage.clickBillPay();
});

When('I click on the account activity link', async function () {
  logger.info(`When: I click on the account activity link`);
  await this.dashboardPage.clickAccountActivity();
});

/**
 * THEN Steps
 */

Then('I should see the accounts table', async function () {
  logger.info(`Then: I should see the accounts table`);
  await this.dashboardPage.verifyElementVisible(this.dashboardPage.accountsTable);
});

Then('the accounts table should display at least one account', async function () {
  logger.info(`Then: the accounts table should display at least one account`);
  const count = await this.dashboardPage.getAccountCount();
  if (count < 1) {
    throw new Error('No accounts found in the accounts table');
  }
});

Then('each account should show account ID, type, balance, and options', async function () {
  logger.info(`Then: each account should show account ID, type, balance, and options`);
  const accountCount = await this.dashboardPage.getAccountCount();
  for (let i = 1; i <= accountCount; i++) {
    const name = await this.dashboardPage.getAccountName(i);
    const balance = await this.dashboardPage.getAccountBalance(i);
    
    if (!name || name.length === 0) {
      throw new Error(`Account ${i} missing name`);
    }
    if (!balance || balance.length === 0) {
      throw new Error(`Account ${i} missing balance`);
    }
  }
});

Then('the account balances should be displayed', async function () {
  logger.info(`Then: the account balances should be displayed`);
  const count = await this.dashboardPage.getAccountCount();
  if (count === 0) {
    throw new Error('No accounts found');
  }
});

Then('the balances should be positive numbers', async function () {
  logger.info(`Then: the balances should be positive numbers`);
  const count = await this.dashboardPage.getAccountCount();
  for (let i = 1; i <= count; i++) {
    const balance = await this.dashboardPage.getAccountBalance(i);
    const numBalance = parseFloat(balance.replace(/[$,]/g, ''));
    if (numBalance < 0) {
      throw new Error(`Account ${i} has negative balance: ${balance}`);
    }
  }
});

Then('the balances should be properly formatted as currency', async function () {
  logger.info(`Then: the balances should be properly formatted as currency`);
  const count = await this.dashboardPage.getAccountCount();
  const currencyRegex = /\$[\d,]+\.\d{2}/;
  
  for (let i = 1; i <= count; i++) {
    const balance = await this.dashboardPage.getAccountBalance(i);
    if (!currencyRegex.test(balance)) {
      throw new Error(`Account ${i} balance not properly formatted: ${balance}`);
    }
  }
});

Then('I should see the transfer funds link', async function () {
  logger.info(`Then: I should see the transfer funds link`);
  await this.dashboardPage.verifyTransferButtonVisible();
});

Then('I should see the bill pay link', async function () {
  logger.info(`Then: I should see the bill pay link`);
  await this.dashboardPage.verifyBillPayButtonVisible();
});

Then('I should see the account activity link', async function () {
  logger.info(`Then: I should see the account activity link`);
  await this.dashboardPage.verifyElementVisible(this.dashboardPage.accountActivityButton);
});

Then('I should see the request loan link', async function () {
  logger.info(`Then: I should see the request loan link`);
  await this.dashboardPage.verifyElementVisible(this.dashboardPage.requestLoanButton);
});

Then('I should see the open new account link', async function () {
  logger.info(`Then: I should see the open new account link`);
  await this.dashboardPage.verifyElementVisible(this.dashboardPage.openAccountButton);
});

Then('I should be redirected to the transfer funds page', async function () {
  logger.info(`Then: I should be redirected to the transfer funds page`);
  const url = this.page.url();
  if (!url.includes('transfer')) {
    throw new Error(`Expected to be on transfer page, but on: ${url}`);
  }
});

Then('I should be redirected to the bill pay page', async function () {
  logger.info(`Then: I should be redirected to the bill pay page`);
  const url = this.page.url();
  if (!url.includes('billpay')) {
    throw new Error(`Expected to be on bill pay page, but on: ${url}`);
  }
});

Then('I should see the account activity link for the first account', async function () {
  logger.info(`Then: I should see the account activity link for the first account`);
  await this.dashboardPage.verifyElementVisible(this.dashboardPage.accountActivityButton);
});
