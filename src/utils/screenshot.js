/**
 * Screenshot Utility
 * Captures full-page screenshots with proper naming and attachment
 */

import path from 'path';
import { fileURLToPath } from 'url';
import logger from './logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function captureStepScreenshot(page, testInfo, stepName) {
  try {
    const safeName = (stepName || 'step').replace(/[^a-zA-Z0-9_-]/g, '_');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${safeName}_${timestamp}.png`;
    
    const screenshotPath = testInfo.outputPath(fileName);
    
    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });
    
    await testInfo.attach(fileName, {
      path: screenshotPath,
      contentType: 'image/png',
    });
    
    logger.info(`Screenshot captured: ${fileName}`);
    return screenshotPath;
  } catch (error) {
    logger.error(`Failed to capture screenshot: ${error.message}`);
    throw error;
  }
}

/**
 * Capture screenshot on test failure
 */
export async function captureFailureScreenshot(page, testInfo, testName) {
  try {
    const safeName = `FAILURE_${(testName || 'test').replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    const fileName = `${safeName}.png`;
    
    const screenshotPath = testInfo.outputPath(fileName);
    
    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });
    
    await testInfo.attach(fileName, {
      path: screenshotPath,
      contentType: 'image/png',
    });
    
    logger.error(`Failure screenshot captured: ${fileName}`);
    return screenshotPath;
  } catch (error) {
    logger.error(`Failed to capture failure screenshot: ${error.message}`);
  }
}
