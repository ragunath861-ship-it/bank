/**
 * Test Hooks
 * Handles Before and After lifecycle events
 * Ensures proper browser cleanup and screenshot capture
 */

import { BeforeAll, AfterAll, Before, After, Status } from '@cucumber/cucumber';
import logger from '../utils/logger.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Global setup before all tests
 */
BeforeAll(async function () {
  logger.info('========== TEST SUITE STARTED ==========');
  logger.info(`Environment: ${process.env.ENVIRONMENT || 'qa'}`);
  logger.info(`Timestamp: ${new Date().toISOString()}`);
  
  // Create directories if they don't exist
  const dirs = [
    './test-results/screenshots',
    './test-results/videos',
    './test-results/logs',
  ];
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      logger.info(`Created directory: ${dir}`);
    }
  });
});

/**
 * Global cleanup after all tests
 */
AfterAll(async function () {
  logger.info('========== TEST SUITE COMPLETED ==========');
  logger.info(`Timestamp: ${new Date().toISOString()}`);
});

/**
 * Before each scenario - Initialize browser and pages
 */
Before(async function (scenario) {
  logger.info(`\n========== SCENARIO START ==========`);
  logger.info(`Scenario: ${scenario.pickle.name}`);
  logger.info(`Tags: ${scenario.pickle.tags.map(t => t.name).join(', ')}`);
  
  this.scenario = scenario;
  this.startTime = Date.now();
});

/**
 * After each scenario - Cleanup and error handling
 */
After(async function (scenario) {
  const duration = Date.now() - this.startTime;
  const durationSeconds = (duration / 1000).toFixed(2);
  
  logger.info(`Scenario Status: ${scenario.result.status}`);
  logger.info(`Duration: ${durationSeconds}s`);
  
  if (scenario.result.status === Status.FAILED) {
    logger.error(`❌ SCENARIO FAILED: ${scenario.pickle.name}`);
    logger.error(`Reason: ${scenario.result.message}`);
    
    // Capture screenshot on failure
    if (this.page && !this.page.isClosed()) {
      try {
        const timestamp = Date.now();
        const safeName = scenario.pickle.name
          .replace(/[^a-zA-Z0-9_-]/g, '_')
          .substring(0, 100);
        const screenshotPath = `./test-results/screenshots/${safeName}_FAILURE_${timestamp}.png`;
        
        await this.page.screenshot({
          path: screenshotPath,
          fullPage: true,
        });
        logger.info(`Failure screenshot captured: ${screenshotPath}`);
      } catch (error) {
        logger.error(`Failed to capture failure screenshot: ${error.message}`);
      }
    }
  } else if (scenario.result.status === Status.PASSED) {
    logger.info(`✓ SCENARIO PASSED: ${scenario.pickle.name}`);
  } else if (scenario.result.status === Status.SKIPPED) {
    logger.warn(`⊝ SCENARIO SKIPPED: ${scenario.pickle.name}`);
  }
  
  // Close browser
  if (this.browser && !this.browser.isClosed()) {
    try {
      await this.browser.close();
      logger.info(`Browser closed successfully`);
    } catch (error) {
      logger.error(`Failed to close browser: ${error.message}`);
    }
  }
  
  logger.info(`========== SCENARIO END ==========\n`);
});
