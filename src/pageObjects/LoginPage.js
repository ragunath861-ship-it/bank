/**
 * Login Page Object
 * Handles all login-related interactions
 */

import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

export class LoginPage extends BasePage {
  // Selectors
  usernameInput = 'input[name="customer.username"]';
  passwordInput = 'input[name="customer.password"]';
  loginButton = 'input[value="Log In"]';
  forgotLoginLink = 'a[href*="lookup"]';
  registerLink = 'a[href*="register"]';
  errorMessage = '.error';
  pageTitle = 'h2';

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    const loginURL = `${process.env.BASE_URL || 'https://parabank.parasoft.com'}/parabank/index.htm`;
    logger.info(`Navigating to login page: ${loginURL}`);
    await this.navigateTo(loginURL);
    await this.verifyElementVisible(this.usernameInput);
  }

  /**
   * Login with credentials
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    try {
      logger.info(`Attempting login with username: ${username}`);
      await this.fill(this.usernameInput, username);
      await this.fill(this.passwordInput, password);
      await this.click(this.loginButton, { waitForNavigation: true });
      logger.info(`Login successful`);
    } catch (error) {
      logger.error(`Login failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify login page is displayed
   */
  async verifyLoginPageDisplayed() {
    logger.info(`Verifying login page is displayed`);
    await this.verifyElementVisible(this.usernameInput);
    await this.verifyElementVisible(this.passwordInput);
    await this.verifyElementVisible(this.loginButton);
  }

  /**
   * Verify error message
   */
  async verifyErrorMessage(expectedMessage) {
    logger.info(`Verifying error message: ${expectedMessage}`);
    await this.verifyElementContainsText(this.errorMessage, expectedMessage);
  }

  /**
   * Click forgot login link
   */
  async clickForgotLoginLink() {
    logger.info(`Clicking forgot login link`);
    await this.click(this.forgotLoginLink);
  }

  /**
   * Click register link
   */
  async clickRegisterLink() {
    logger.info(`Clicking register link`);
    await this.click(this.registerLink);
  }

  /**
   * Verify username field is empty
   */
  async verifyUsernameFieldEmpty() {
    const value = await this.getAttribute(this.usernameInput, 'value');
    if (value) {
      throw new Error('Username field should be empty');
    }
    logger.info(`✓ Username field is empty`);
  }

  /**
   * Verify password field is empty
   */
  async verifyPasswordFieldEmpty() {
    const value = await this.getAttribute(this.passwordInput, 'value');
    if (value) {
      throw new Error('Password field should be empty');
    }
    logger.info(`✓ Password field is empty`);
  }
}

export default LoginPage;
