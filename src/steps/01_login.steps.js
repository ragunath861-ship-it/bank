/**
 * Login Step Definitions
 * Handles all login-related step implementations
 */

import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import LoginPage from '../pageObjects/LoginPage.js';
import DashboardPage from '../pageObjects/DashboardPage.js';
import { testUsers } from '../testData/testDataConfig.js';
import { config } from '../config/config.js';
import logger from '../utils/logger.js';

let page;
let loginPage;
let dashboardPage;
const environment = process.env.ENVIRONMENT || 'qa';

/**
 * Initialize browser and page for each scenario
 */
Before(async function () {
  logger.info(`Starting test scenario in ${environment} environment`);
  const browser = await chromium.launch({
    headless: config.headless,
    slowMo: config.slowmo,
  });
  page = await browser.newPage();
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  this.page = page;
  this.loginPage = loginPage;
  this.dashboardPage = dashboardPage;
  this.browser = browser;
});

/**
 * Close browser after each scenario
 */
After(async function (scenario) {
  if (scenario.result.status === 'FAILED') {
    logger.error(`Scenario failed: ${scenario.pickle.name}`);
    try {
      const timestamp = Date.now();
      await page.screenshot({
        path: `./test-results/screenshots/failure_${timestamp}.png`,
        fullPage: true,
      });
    } catch (error) {
      logger.error(`Failed to capture screenshot: ${error.message}`);
    }
  }
  
  if (this.browser) {
    await this.browser.close();
    logger.info(`Browser closed`);
  }
});

/**
 * GIVEN Steps
 */

Given('I am on the ParaBank login page', async function () {
  logger.info(`Given: I am on the ParaBank login page`);
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageDisplayed();
});

/**
 * WHEN Steps
 */

When('I enter valid username and password', async function () {
  logger.info(`When: I enter valid username and password`);
  const user = testUsers[environment].validUser;
  await loginPage.fill(loginPage.usernameInput, user.username);
  await loginPage.fill(loginPage.passwordInput, user.password);
});

When('I enter an invalid username and valid password', async function () {
  logger.info(`When: I enter an invalid username and valid password`);
  const validUser = testUsers[environment].validUser;
  const invalidUser = testUsers[environment].invalidUser;
  await loginPage.fill(loginPage.usernameInput, invalidUser.username);
  await loginPage.fill(loginPage.passwordInput, validUser.password);
});

When('I enter a valid username and invalid password', async function () {
  logger.info(`When: I enter a valid username and invalid password`);
  const validUser = testUsers[environment].validUser;
  const invalidUser = testUsers[environment].invalidUser;
  await loginPage.fill(loginPage.usernameInput, validUser.username);
  await loginPage.fill(loginPage.passwordInput, invalidUser.password);
});

When('I click the login button', async function () {
  logger.info(`When: I click the login button`);
  await loginPage.click(loginPage.loginButton, { waitForNavigation: true });
});

When('I click the login button without entering credentials', async function () {
  logger.info(`When: I click the login button without entering credentials`);
  await loginPage.click(loginPage.loginButton);
});

When('I click the logout button', async function () {
  logger.info(`When: I click the logout button`);
  await dashboardPage.logout();
});

/**
 * THEN Steps
 */

Then('I should see the dashboard page', async function () {
  logger.info(`Then: I should see the dashboard page`);
  await dashboardPage.verifyDashboardDisplayed();
});

Then('the welcome message should contain my username', async function () {
  logger.info(`Then: the welcome message should contain my username`);
  const user = testUsers[environment].validUser;
  const message = await dashboardPage.getWelcomeMessage();
  if (!message.includes(user.username)) {
    throw new Error(`Welcome message does not contain username: ${user.username}`);
  }
});

Then('I should see an error message', async function () {
  logger.info(`Then: I should see an error message`);
  const isVisible = await loginPage.isElementVisible(loginPage.errorMessage);
  if (!isVisible) {
    throw new Error('Error message is not visible');
  }
});

Then('the error message should contain {string}', async function (text) {
  logger.info(`Then: the error message should contain "${text}"`);
  await loginPage.verifyElementContainsText(loginPage.errorMessage, text);
});

Then('I should be redirected to the login page', async function () {
  logger.info(`Then: I should be redirected to the login page`);
  await page.waitForNavigation({ waitUntil: 'networkidle' });
  const url = page.url();
  if (!url.includes('index.htm')) {
    throw new Error(`Expected to be on login page, but on: ${url}`);
  }
});

Then('I should see the username input field', async function () {
  logger.info(`Then: I should see the username input field`);
  await loginPage.verifyElementVisible(loginPage.usernameInput);
});

Then('I should see the password input field', async function () {
  logger.info(`Then: I should see the password input field`);
  await loginPage.verifyElementVisible(loginPage.passwordInput);
});

Then('I should see the login button', async function () {
  logger.info(`Then: I should see the login button`);
  await loginPage.verifyElementVisible(loginPage.loginButton);
});

Then('I should see the forgot login link', async function () {
  logger.info(`Then: I should see the forgot login link`);
  await loginPage.verifyElementVisible(loginPage.forgotLoginLink);
});

Then('I should see the register link', async function () {
  logger.info(`Then: I should see the register link`);
  await loginPage.verifyElementVisible(loginPage.registerLink);
});
