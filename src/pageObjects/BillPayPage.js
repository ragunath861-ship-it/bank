/**
 * Bill Pay Page Object
 * Handles all bill pay interactions
 */

import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

export class BillPayPage extends BasePage {
  // Selectors
  payeeNameInput = '#payee\\.name';
  payeeAddressInput = '#payee\\.address\\.street';
  payeeCityInput = '#payee\\.address\\.city';
  payeeStateInput = '#payee\\.address\\.state';
  payeeZipInput = '#payee\\.address\\.zipCode';
  payeePhoneInput = '#payee\\.phoneNumber';
  payeeAccountInput = '#payee\\.accountNumber';
  payeeAccountConfirmInput = '#payee\\.accountNumberConfirm';
  fromAccountDropdown = '#fromAccountId';
  amountInput = '#amount';
  payDateInput = '#paymentDate';
  sendPaymentButton = 'input[value="Send Payment"]';
  successMessage = '.success';
  errorMessage = '.error';
  pageTitle = 'h2';

  /**
   * Verify bill pay page is displayed
   */
  async verifyBillPayPageDisplayed() {
    logger.info(`Verifying bill pay page is displayed`);
    await this.verifyElementVisible(this.payeeNameInput);
    await this.verifyElementVisible(this.amountInput);
    await this.verifyElementVisible(this.sendPaymentButton);
  }

  /**
   * Enter payee details
   */
  async enterPayeeDetails(payeeData) {
    try {
      logger.info(`Entering payee details`);
      await this.fill(this.payeeNameInput, payeeData.name);
      await this.fill(this.payeeAddressInput, payeeData.address);
      await this.fill(this.payeeCityInput, payeeData.city);
      await this.fill(this.payeeStateInput, payeeData.state);
      await this.fill(this.payeeZipInput, payeeData.zip);
      
      if (payeeData.phone) {
        await this.fill(this.payeePhoneInput, payeeData.phone);
      }
      
      logger.info(`Payee details entered successfully`);
    } catch (error) {
      logger.error(`Failed to enter payee details: ${error.message}`);
      throw error;
    }
  }

  /**
   * Enter payment details
   */
  async enterPaymentDetails(paymentData) {
    try {
      logger.info(`Entering payment details`);
      await this.fill(this.payeeAccountInput, paymentData.accountNumber);
      await this.fill(this.payeeAccountConfirmInput, paymentData.accountNumber);
      await this.selectDropdownOption(this.fromAccountDropdown, paymentData.fromAccount);
      await this.fill(this.amountInput, paymentData.amount);
      
      if (paymentData.payDate) {
        await this.fill(this.payDateInput, paymentData.payDate);
      }
      
      logger.info(`Payment details entered successfully`);
    } catch (error) {
      logger.error(`Failed to enter payment details: ${error.message}`);
      throw error;
    }
  }

  /**
   * Send bill payment
   */
  async sendPayment(payeeData, paymentData) {
    logger.info(`Sending bill payment`);
    await this.enterPayeeDetails(payeeData);
    await this.enterPaymentDetails(paymentData);
    await this.click(this.sendPaymentButton);
  }

  /**
   * Verify payment success
   */
  async verifyPaymentSuccessful() {
    logger.info(`Verifying payment successful`);
    await this.verifyElementVisible(this.successMessage);
    await this.verifyElementContainsText(this.successMessage, 'successfully');
  }

  /**
   * Verify payment error
   */
  async verifyPaymentError(expectedError) {
    logger.info(`Verifying payment error: ${expectedError}`);
    await this.verifyElementContainsText(this.errorMessage, expectedError);
  }
}

export default BillPayPage;
