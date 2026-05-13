/**
 * Base Page Object Class
 * Provides common functionality for all page objects
 */

import {
  waitForElementVisible,
  waitForElementEnabled,
  waitForElementWithText,
  waitForNavigation,
  waitForAPIResponse,
  retryOperation,
} from '../utils/wait.js';
import {
  assertElementVisible,
  assertElementContainsText,
  assertPageURL,
} from '../utils/assertions.js';
import logger from '../utils/logger.js';
import { config } from '../config/config.js';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = config.timeout || 30000;
  }

  /**
   * Navigate to page URL
   */
  async navigateTo(url) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /**
   * Get current page URL
   */
  getCurrentURL() {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Click element with retry mechanism
   */
  async click(selector, options = {}) {
    try {
      await waitForElementVisible(this.page, selector);
      await waitForElementEnabled(this.page, selector);
      logger.info(`Clicking element: ${selector}`);
      await this.page.click(selector);
      
      if (options.waitForNavigation) {
        await this.page.waitForNavigation({ waitUntil: 'networkidle' });
      }
    } catch (error) {
      logger.error(`Failed to click element: ${selector}`);
      throw error;
    }
  }

  /**
   * Fill input field
   */
  async fill(selector, value) {
    try {
      await waitForElementVisible(this.page, selector);
      logger.info(`Filling element: ${selector} with value: ${value}`);
      await this.page.fill(selector, value);
    } catch (error) {
      logger.error(`Failed to fill element: ${selector}`);
      throw error;
    }
  }

  /**
   * Type text character by character
   */
  async type(selector, text, delay = 50) {
    try {
      await waitForElementVisible(this.page, selector);
      logger.info(`Typing in element: ${selector}`);
      await this.page.locator(selector).type(text, { delay });
    } catch (error) {
      logger.error(`Failed to type in element: ${selector}`);
      throw error;
    }
  }

  /**
   * Get element text
   */
  async getText(selector) {
    try {
      await waitForElementVisible(this.page, selector);
      const text = await this.page.textContent(selector);
      return text?.trim() || '';
    } catch (error) {
      logger.error(`Failed to get text from element: ${selector}`);
      throw error;
    }
  }

  /**
   * Get element attribute
   */
  async getAttribute(selector, attribute) {
    try {
      return await this.page.getAttribute(selector, attribute);
    } catch (error) {
      logger.error(`Failed to get attribute "${attribute}" from element: ${selector}`);
      throw error;
    }
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector) {
    try {
      const element = await this.page.$(selector);
      return element ? await element.isVisible() : false;
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element exists
   */
  async isElementPresent(selector) {
    try {
      return (await this.page.$(selector)) !== null;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get multiple elements
   */
  async getAllElements(selector) {
    try {
      return await this.page.$$(selector);
    } catch (error) {
      logger.error(`Failed to get elements: ${selector}`);
      throw error;
    }
  }

  /**
   * Wait for element and verify visibility
   */
  async verifyElementVisible(selector, timeout = this.timeout) {
    await assertElementVisible(this.page, selector);
  }

  /**
   * Wait for text in element
   */
  async verifyElementContainsText(selector, text, timeout = this.timeout) {
    await assertElementContainsText(this.page, selector, text);
  }

  /**
   * Select option from dropdown
   */
  async selectDropdownOption(selector, value) {
    try {
      await waitForElementVisible(this.page, selector);
      logger.info(`Selecting option: ${value} from dropdown: ${selector}`);
      await this.page.selectOption(selector, value);
    } catch (error) {
      logger.error(`Failed to select option from dropdown: ${selector}`);
      throw error;
    }
  }

  /**
   * Clear input field
   */
  async clear(selector) {
    try {
      await waitForElementVisible(this.page, selector);
      logger.info(`Clearing element: ${selector}`);
      await this.page.fill(selector, '');
    } catch (error) {
      logger.error(`Failed to clear element: ${selector}`);
      throw error;
    }
  }

  /**
   * Switch to iframe
   */
  async switchToFrame(selector) {
    try {
      const frameHandle = await this.page.$(selector);
      return await frameHandle.contentFrame();
    } catch (error) {
      logger.error(`Failed to switch to frame: ${selector}`);
      throw error;
    }
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    this.page.on('dialog', dialog => dialog.accept());
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    this.page.on('dialog', dialog => dialog.dismiss());
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    const fileName = `${name}_${Date.now()}.png`;
    logger.info(`Taking screenshot: ${fileName}`);
    await this.page.screenshot({ path: `./test-results/screenshots/${fileName}`, fullPage: true });
  }

  /**
   * Reload page
   */
  async reloadPage() {
    logger.info(`Reloading page`);
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  /**
   * Close page
   */
  async closePage() {
    logger.info(`Closing page`);
    await this.page.close();
  }
}

export default BasePage;
