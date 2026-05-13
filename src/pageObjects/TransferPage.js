/**
 * Transfer Funds Page Object
 * Handles all transfer funds interactions
 */

import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

export class TransferPage extends BasePage {
  // Selectors
  fromAccountDropdown = '#fromAccountId';
  toAccountDropdown = '#toAccountId';
  amountInput = '#amount';
  transferButton = 'input[value="Transfer"]';
  successMessage = '.success';
  errorMessage = '.error';
  pageTitle = 'h2';
  transferCompleteMessage = 'p[class*="success"]';
  transactionID = '.transactionID';

  /**
   * Verify transfer page is displayed
   */
  async verifyTransferPageDisplayed() {
    logger.info(`Verifying transfer page is displayed`);
    await this.verifyElementVisible(this.fromAccountDropdown);
    await this.verifyElementVisible(this.toAccountDropdown);
    await this.verifyElementVisible(this.amountInput);
    await this.verifyElementVisible(this.transferButton);
  }

  /**
   * Transfer funds between accounts
   * @param {string} fromAccount - From account ID
   * @param {string} toAccount - To account ID
   * @param {string} amount - Transfer amount
   */
  async transferFunds(fromAccount, toAccount, amount) {
    try {
      logger.info(`Transferring $${amount} from account ${fromAccount} to account ${toAccount}`);
      await this.selectDropdownOption(this.fromAccountDropdown, fromAccount);
      await this.selectDropdownOption(this.toAccountDropdown, toAccount);
      await this.fill(this.amountInput, amount);
      await this.click(this.transferButton);
      logger.info(`Transfer initiated successfully`);
    } catch (error) {
      logger.error(`Failed to transfer funds: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify transfer success message
   */
  async verifyTransferSuccessful() {
    logger.info(`Verifying transfer successful`);
    await this.verifyElementVisible(this.successMessage);
    await this.verifyElementContainsText(this.successMessage, 'successfully');
  }

  /**
   * Get transaction ID from success message
   */
  async getTransactionID() {
    const id = await this.getText(this.transactionID);
    logger.info(`Transaction ID: ${id}`);
    return id;
  }

  /**
   * Verify error message on transfer
   */
  async verifyTransferError(expectedError) {
    logger.info(`Verifying transfer error: ${expectedError}`);
    await this.verifyElementContainsText(this.errorMessage, expectedError);
  }

  /**
   * Verify from account dropdown populated
   */
  async verifyFromAccountDropdownPopulated() {
    logger.info(`Verifying from account dropdown is populated`);
    await this.verifyElementVisible(this.fromAccountDropdown);
  }

  /**
   * Verify to account dropdown populated
   */
  async verifyToAccountDropdownPopulated() {
    logger.info(`Verifying to account dropdown is populated`);
    await this.verifyElementVisible(this.toAccountDropdown);
  }

  /**
   * Verify transfer button is enabled
   */
  async verifyTransferButtonEnabled() {
    logger.info(`Verifying transfer button is enabled`);
    const isEnabled = await this.page.$eval(this.transferButton, el => !el.disabled);
    if (!isEnabled) {
      throw new Error('Transfer button is not enabled');
    }
  }
}

export default TransferPage;
