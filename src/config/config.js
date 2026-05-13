/**
 * Configuration Manager
 * Handles environment-specific configuration
 * Supports: QA, UAT environments
 */

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load environment variables from .env files
dotenv.config({ path: path.join(__dirname, '../../.env') });
dotenv.config({ path: path.join(__dirname, `../../.env.${process.env.ENVIRONMENT || 'qa'}`) });

const environments = {
  qa: {
    baseURL: 'https://parabank.parasoft.com',
    apiBaseURL: 'https://parabank.parasoft.com/parabank/services',
    browser: 'chromium',
    headless: true,
    slowmo: 0,
    timeout: 30000,
    retries: 1,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    apiTimeout: 10000,
  },
  uat: {
    baseURL: process.env.UAT_BASE_URL || 'https://parabank.parasoft.com',
    apiBaseURL: process.env.UAT_API_BASE_URL || 'https://parabank.parasoft.com/parabank/services',
    browser: 'chromium',
    headless: true,
    slowmo: 500,
    timeout: 40000,
    retries: 2,
    screenshot: 'always',
    video: 'always',
    apiTimeout: 15000,
  },
};

const currentEnvironment = (process.env.ENVIRONMENT || 'qa').toLowerCase();

if (!environments[currentEnvironment]) {
  throw new Error(`Invalid environment: ${currentEnvironment}. Supported: ${Object.keys(environments).join(', ')}`);
}

export const config = {
  ...environments[currentEnvironment],
  environment: currentEnvironment,
  isQA: currentEnvironment === 'qa',
  isUAT: currentEnvironment === 'uat',

  // Test Data
  testData: {
    defaultTimeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
  },

  // Reporting
  reporting: {
    generateHTMLReport: true,
    generateJSONReport: true,
    generateAllureReport: false,
    reportPath: './cucumber-report',
    screenshotPath: './test-results/screenshots',
    videoPath: './test-results/videos',
  },

  // Parallel Execution
  parallel: {
    enabled: process.env.PARALLEL_EXECUTION === 'true',
    workers: parseInt(process.env.WORKERS || '4'),
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    logPath: './test-results/logs',
  },
};

export default config;
