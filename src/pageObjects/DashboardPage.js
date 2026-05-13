/**
 * Dashboard Page Object
 * Handles all dashboard interactions after login
 */

import { BasePage } from './BasePage.js';
import logger from '../utils/logger.js';

export class DashboardPage extends BasePage {
  // Selectors
  welcomeMessage = '.smallText';
  accountsTable = '.accountTable';
  accountRow = '.accountTable tbody tr';
  logoutButton = 'a[href*="logout"]';
  transferButton = 'a[href*="transfer"]';
  billPayButton = 'a[href*="billpay"]';
  accountActivityButton = 'a[href*="activity"]';
  openAccountButton = 'a[href*="openaccount"]';
  requestLoanButton = 'a[href*="requestloan"]';
  findTransactionsButton = 'a[href*="findtransactions"]';
  updateProfileButton = 'a[href*="profile"]';
  pageTitle = 'h2';
  accountName = (index) => `.accountTable tr:nth-child(${index}) td:nth-child(1)`;
  accountBalance = (index) => `.accountTable tr:nth-child(${index}) td:nth-child(3)`;

  /**
   * Verify dashboard is displayed
   */
  async verifyDashboardDisplayed() {
    logger.info(`Verifying dashboard is displayed`);
    await this.verifyElementVisible(this.welcomeMessage);
    await this.verifyElementVisible(this.accountsTable);
  }

  /**
   * Get welcome message
   */
  async getWelcomeMessage() {
    const message = await this.getText(this.welcomeMessage);
    logger.info(`Welcome message: ${message}`);
    return message;
  }

  /**
   * Verify welcome message contains username
   */
  async verifyWelcomeMessage(username) {
    logger.info(`Verifying welcome message contains: ${username}`);
    await this.verifyElementContainsText(this.welcomeMessage, username);
  }

  /**
   * Get account count
   */
  async getAccountCount() {
    const accounts = await this.getAllElements(this.accountRow);
    const count = accounts.length;
    logger.info(`Found ${count} accounts`);
    return count;
  }

  /**
   * Get account balance by index
   */
  async getAccountBalance(index) {
    const balance = await this.getText(this.accountBalance(index));
    logger.info(`Account ${index} balance: ${balance}`);
    return balance;
  }

  /**
   * Get account name by index
   */
  async getAccountName(index) {
    const name = await this.getText(this.accountName(index));
    logger.info(`Account ${index} name: ${name}`);
    return name;
  }

  /**
   * Click logout button
   */
  async logout() {
    logger.info(`Clicking logout button`);
    await this.click(this.logoutButton);
  }

  /**
   * Click transfer funds button
   */
  async clickTransferFunds() {
    logger.info(`Clicking transfer funds button`);
    await this.click(this.transferButton, { waitForNavigation: true });
  }

  /**
   * Click bill pay button
   */
  async clickBillPay() {
    logger.info(`Clicking bill pay button`);
    await this.click(this.billPayButton, { waitForNavigation: true });
  }

  /**
   * Click account activity button
   */
  async clickAccountActivity() {
    logger.info(`Clicking account activity button`);
    await this.click(this.accountActivityButton, { waitForNavigation: true });
  }

  /**
   * Verify transfer button is visible
   */
  async verifyTransferButtonVisible() {
    logger.info(`Verifying transfer button is visible`);
    await this.verifyElementVisible(this.transferButton);
  }

  /**
   * Verify bill pay button is visible
   */
  async verifyBillPayButtonVisible() {
    logger.info(`Verifying bill pay button is visible`);
    await this.verifyElementVisible(this.billPayButton);
  }
}

export default DashboardPage;
