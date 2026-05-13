/**
 * Test Data Configuration
 * Environment-specific test data
 */

export const testUsers = {
  qa: {
    // Valid test user for QA - should exist in QA environment
    validUser: {
      username: 'john',
      password: 'demo',
    },
    invalidUser: {
      username: 'invaliduser',
      password: 'invalidpassword',
    },
  },
  uat: {
    // Valid test user for UAT - should exist in UAT environment
    validUser: {
      username: 'john',
      password: 'demo',
    },
    invalidUser: {
      username: 'invaliduser',
      password: 'invalidpassword',
    },
  },
};

export const testAccounts = {
  qa: {
    fromAccount: '13344',
    toAccount: '13645',
    accountForTransfer: '15395',
  },
  uat: {
    fromAccount: '13344',
    toAccount: '13645',
    accountForTransfer: '15395',
  },
};

export const testAmounts = {
  validAmounts: ['10.00', '100.00', '500.00', '1000.00'],
  invalidAmounts: ['0', '-100', 'abc', ''],
};

export const timeoutValues = {
  short: 5000,
  medium: 15000,
  long: 30000,
  apiTimeout: 10000,
};

export const retryConfig = {
  maxAttempts: 3,
  delayMs: 1000,
};

export default {
  testUsers,
  testAccounts,
  testAmounts,
  timeoutValues,
  retryConfig,
};
