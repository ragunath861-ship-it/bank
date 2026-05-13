/**
 * Wait Utilities
 * Provides resilient wait mechanisms to avoid flaky tests
 */

import logger from './logger.js';
import { config } from '../config/config.js';

const DEFAULT_TIMEOUT = config.timeout || 30000;
const RETRY_ATTEMPTS = config.testData.retryAttempts || 3;
const RETRY_DELAY = config.testData.retryDelay || 1000;

/**
 * Wait for element to be visible with retry mechanism
 */
export async function waitForElementVisible(page, selector, timeout = DEFAULT_TIMEOUT) {
  let lastError;
  
  for (let attempt = 1; attempt <= RETRY_ATTEMPTS; attempt++) {
    try {
      await page.waitForSelector(selector, { state: 'visible', timeout });
      logger.info(`Element visible: ${selector} (Attempt ${attempt})`);
      return true;
    } catch (error) {
      lastError = error;
      if (attempt < RETRY_ATTEMPTS) {
        logger.warn(`Element not visible: ${selector} (Attempt ${attempt}/${RETRY_ATTEMPTS}). Retrying...`);
        await page.waitForTimeout(RETRY_DELAY);
      }
    }
  }
  
  logger.error(`Failed to find visible element: ${selector}`);
  throw lastError;
}

/**
 * Wait for element to be enabled
 */
export async function waitForElementEnabled(page, selector, timeout = DEFAULT_TIMEOUT) {
  await page.waitForSelector(selector, { state: 'visible', timeout });
  const element = await page.$(selector);
  
  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }
  
  await element.waitForElementState('enabled', { timeout });
  logger.info(`Element enabled: ${selector}`);
  return true;
}

/**
 * Wait for element to contain text
 */
export async function waitForElementWithText(page, selector, text, timeout = DEFAULT_TIMEOUT) {
  await page.waitForSelector(selector, { state: 'visible', timeout });
  
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    const elementText = await page.textContent(selector);
    if (elementText.includes(text)) {
      logger.info(`Element text found: ${selector} contains "${text}"`);
      return true;
    }
    await page.waitForTimeout(500);
  }
  
  throw new Error(`Element text not found: ${selector} does not contain "${text}"`);
}

/**
 * Wait for navigation to complete
 */
export async function waitForNavigation(page, action, timeout = DEFAULT_TIMEOUT) {
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle', timeout }),
    action(),
  ]);
  
  logger.info(`Navigation completed. Current URL: ${page.url()}`);
}

/**
 * Wait for API response
 */
export async function waitForAPIResponse(page, urlPattern, timeout = config.apiTimeout || 10000) {
  const response = await page.waitForResponse(
    response => response.url().includes(urlPattern),
    { timeout }
  );
  
  logger.info(`API response received: ${response.url()} (Status: ${response.status()})`);
  return response;
}

/**
 * Retry mechanism for flaky operations
 */
export async function retryOperation(operation, maxAttempts = RETRY_ATTEMPTS, delayMs = RETRY_DELAY) {
  let lastError;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      logger.info(`Attempting operation (Attempt ${attempt}/${maxAttempts})`);
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < maxAttempts) {
        logger.warn(`Operation failed (Attempt ${attempt}/${maxAttempts}). Retrying after ${delayMs}ms...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
  }
  
  logger.error(`Operation failed after ${maxAttempts} attempts`);
  throw lastError;
}
