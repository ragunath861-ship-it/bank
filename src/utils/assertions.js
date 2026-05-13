/**
 * Common Assertions Utility
 * Provides reusable, meaningful assertions
 */

import logger from './logger.js';

/**
 * Assert element is visible
 */
export async function assertElementVisible(page, selector, message = '') {
  const element = await page.$(selector);
  const isVisible = await element?.isVisible();
  
  if (!isVisible) {
    throw new Error(`Expected element to be visible: ${selector}. ${message}`);
  }
  
  logger.info(`✓ Element is visible: ${selector}`);
}

/**
 * Assert element is hidden
 */
export async function assertElementHidden(page, selector, message = '') {
  const element = await page.$(selector);
  const isHidden = !element || !(await element.isVisible());
  
  if (!isHidden) {
    throw new Error(`Expected element to be hidden: ${selector}. ${message}`);
  }
  
  logger.info(`✓ Element is hidden: ${selector}`);
}

/**
 * Assert element contains text
 */
export async function assertElementContainsText(page, selector, expectedText, message = '') {
  const actualText = await page.textContent(selector);
  
  if (!actualText || !actualText.includes(expectedText)) {
    throw new Error(`Expected element to contain "${expectedText}", but got "${actualText}". ${message}`);
  }
  
  logger.info(`✓ Element contains text: "${expectedText}"`);
}

/**
 * Assert exact text match
 */
export async function assertElementText(page, selector, expectedText, message = '') {
  const actualText = (await page.textContent(selector))?.trim();
  const expected = expectedText.trim();
  
  if (actualText !== expected) {
    throw new Error(`Expected text "${expected}", but got "${actualText}". ${message}`);
  }
  
  logger.info(`✓ Element text matches: "${expected}"`);
}

/**
 * Assert element enabled
 */
export async function assertElementEnabled(page, selector, message = '') {
  const element = await page.$(selector);
  const isEnabled = await element?.isEnabled();
  
  if (!isEnabled) {
    throw new Error(`Expected element to be enabled: ${selector}. ${message}`);
  }
  
  logger.info(`✓ Element is enabled: ${selector}`);
}

/**
 * Assert element disabled
 */
export async function assertElementDisabled(page, selector, message = '') {
  const element = await page.$(selector);
  const isDisabled = !element || !(await element.isEnabled());
  
  if (!isDisabled) {
    throw new Error(`Expected element to be disabled: ${selector}. ${message}`);
  }
  
  logger.info(`✓ Element is disabled: ${selector}`);
}

/**
 * Assert page URL
 */
export async function assertPageURL(page, expectedURL, message = '') {
  const actualURL = page.url();
  
  if (!actualURL.includes(expectedURL)) {
    throw new Error(`Expected URL to contain "${expectedURL}", but got "${actualURL}". ${message}`);
  }
  
  logger.info(`✓ URL matches: ${expectedURL}`);
}

/**
 * Assert page title
 */
export async function assertPageTitle(page, expectedTitle, message = '') {
  const actualTitle = await page.title();
  
  if (!actualTitle.includes(expectedTitle)) {
    throw new Error(`Expected title to contain "${expectedTitle}", but got "${actualTitle}". ${message}`);
  }
  
  logger.info(`✓ Page title matches: "${expectedTitle}"`);
}

/**
 * Assert element count
 */
export async function assertElementCount(page, selector, expectedCount, message = '') {
  const elements = await page.$$(selector);
  const actualCount = elements.length;
  
  if (actualCount !== expectedCount) {
    throw new Error(`Expected ${expectedCount} elements, but found ${actualCount}. ${message}`);
  }
  
  logger.info(`✓ Element count matches: ${expectedCount}`);
}

/**
 * Assert element attribute value
 */
export async function assertElementAttribute(page, selector, attribute, expectedValue, message = '') {
  const element = await page.$(selector);
  const actualValue = await element?.getAttribute(attribute);
  
  if (actualValue !== expectedValue) {
    throw new Error(
      `Expected attribute "${attribute}" to be "${expectedValue}", but got "${actualValue}". ${message}`
    );
  }
  
  logger.info(`✓ Element attribute matches: ${attribute}="${expectedValue}"`);
}
