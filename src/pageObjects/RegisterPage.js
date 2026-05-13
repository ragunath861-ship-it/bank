/**
 * Register Page Object
 * Handles all registration interactions
 */

import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

export class RegisterPage extends BasePage {
  // Selectors
  firstNameInput = 'input[id="customer\\.firstName"]';
  lastNameInput = 'input[id="customer\\.lastName"]';
  addressInput = 'input[id="customer\\.address\\.street"]';
  cityInput = 'input[id="customer\\.address\\.city"]';
  stateInput = 'input[id="customer\\.address\\.state"]';
  zipCodeInput = 'input[id="customer\\.address\\.zipCode"]';
  phoneInput = 'input[id="customer\\.phoneNumber"]';
  ssnInput = 'input[id="customer\\.ssn"]';
  usernameInput = 'input[id="customer\\.username"]';
  passwordInput = 'input[id="customer\\.password"]';
  passwordConfirmInput = 'input[id="repeatedPassword"]';
  registerButton = 'input[value="Register"]';
  successMessage = '.success';
  errorMessage = '.error';
  pageTitle = 'h2';
  registrationCompleteMessage = 'p[class*="success"]';

  /**
   * Navigate to registration page
   */
  async navigateToRegistrationPage() {
    const registerURL = `${process.env.BASE_URL || 'https://parabank.parasoft.com'}/parabank/register.htm`;
    logger.info(`Navigating to registration page: ${registerURL}`);
    await this.navigateTo(registerURL);
    await this.verifyElementVisible(this.firstNameInput);
  }

  /**
   * Verify registration page is displayed
   */
  async verifyRegistrationPageDisplayed() {
    logger.info(`Verifying registration page is displayed`);
    await this.verifyElementVisible(this.firstNameInput);
    await this.verifyElementVisible(this.usernameInput);
    await this.verifyElementVisible(this.passwordInput);
    await this.verifyElementVisible(this.registerButton);
  }

  /**
   * Register new user
   */
  async registerUser(userData) {
    try {
      logger.info(`Registering new user: ${userData.username}`);
      await this.fill(this.firstNameInput, userData.firstName);
      await this.fill(this.lastNameInput, userData.lastName);
      await this.fill(this.addressInput, userData.address);
      await this.fill(this.cityInput, userData.city);
      await this.fill(this.stateInput, userData.state);
      await this.fill(this.zipCodeInput, userData.zipCode);
      await this.fill(this.phoneInput, userData.phone);
      await this.fill(this.ssnInput, userData.ssn);
      await this.fill(this.usernameInput, userData.username);
      await this.fill(this.passwordInput, userData.password);
      await this.fill(this.passwordConfirmInput, userData.password);
      await this.click(this.registerButton);
      logger.info(`Registration request submitted`);
    } catch (error) {
      logger.error(`Failed to register user: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify registration success
   */
  async verifyRegistrationSuccessful() {
    logger.info(`Verifying registration successful`);
    await this.verifyElementVisible(this.successMessage);
    await this.verifyElementContainsText(this.successMessage, 'successfully');
  }

  /**
   * Verify registration error
   */
  async verifyRegistrationError(expectedError) {
    logger.info(`Verifying registration error: ${expectedError}`);
    await this.verifyElementContainsText(this.errorMessage, expectedError);
  }

  /**
   * Verify username error
   */
  async verifyUsernameError(expectedError) {
    logger.info(`Verifying username error: ${expectedError}`);
    await this.verifyElementContainsText(this.errorMessage, expectedError);
  }
}

export default RegisterPage;
