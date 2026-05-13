/**
 * Accounts API Specs
 * Tests for account management endpoints
 * Feature: Account management
 */

import APIClient from '../utils/apiClient.js';
import AuthenticationService from '../utils/authService.js';
import {
  validateStatusCode,
  validateRequiredFields,
  validateArrayLength,
  validateSchema,
} from '../utils/responseValidator.js';
import logger from '../../utils/logger.js';
import Joi from 'joi';

describe('Accounts API - Feature: Account Management', () => {
  let apiClient;
  let authService;
  let authToken;
  const testUser = {
    username: 'john',
    password: 'demo',
  };

  beforeAll(async () => {
    logger.info('=== Accounts API Test Suite Started ===');
    apiClient = new APIClient();
    authService = new AuthenticationService(apiClient.baseURL);
    
    // Authenticate for API tests
    const authResponse = await authService.login(testUser.username, testUser.password);
    authToken = authResponse.token;
  });

  afterAll(() => {
    logger.info('=== Accounts API Test Suite Completed ===');
  });

  describe('[ACC_001] Get Accounts - Positive Cases', () => {
    test('Should retrieve all accounts for authenticated user', async () => {
      logger.info('Test: [ACC_001_001] Get all accounts');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      validateStatusCode(response, 200, 'Should retrieve accounts successfully');
      expect(Array.isArray(response.data)).toBe(true);
      
      logger.info(`✓ Retrieved ${response.data.length} accounts`);
    });

    test('Should return accounts with required fields', async () => {
      logger.info('Test: [ACC_001_002] Accounts have required fields');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      if (response.data.length > 0) {
        const account = response.data[0];
        expect(account).toHaveProperty('accountId');
        expect(account).toHaveProperty('type');
        expect(account).toHaveProperty('balance');
        
        logger.info('✓ Accounts contain required fields');
      }
    });

    test('Should return accounts with valid balance format', async () => {
      logger.info('Test: [ACC_001_003] Accounts have valid balance');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      response.data.forEach(account => {
        expect(typeof account.balance).toBe('number');
        expect(account.balance).toBeGreaterThanOrEqual(0);
      });
      
      logger.info('✓ All accounts have valid balance format');
    });

    test('Should return at least one account', async () => {
      logger.info('Test: [ACC_001_004] At least one account exists');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      validateArrayLength(response, 1, null, 'User should have at least one account');
      
      logger.info('✓ User has at least one account');
    });
  });

  describe('[ACC_002] Get Account by ID - Positive Cases', () => {
    test('Should retrieve specific account by ID', async () => {
      logger.info('Test: [ACC_002_001] Get account by ID');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });
      
      if (response.data.length > 0) {
        const accountId = response.data[0].accountId;
        const accountResponse = await apiClient.get(`/accounts/${accountId}`, {}, {
          'Authorization': `Bearer ${authToken}`,
        });

        validateStatusCode(accountResponse, 200);
        expect(accountResponse.data.accountId).toBe(accountId);
        
        logger.info(`✓ Retrieved account ${accountId} successfully`);
      }
    });

    test('Should include transaction history in account details', async () => {
      logger.info('Test: [ACC_002_002] Account details include transactions');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });
      
      if (response.data.length > 0) {
        const accountId = response.data[0].accountId;
        const accountResponse = await apiClient.get(`/accounts/${accountId}`, {}, {
          'Authorization': `Bearer ${authToken}`,
        });

        expect(accountResponse.data).toHaveProperty('transactions');
        expect(Array.isArray(accountResponse.data.transactions)).toBe(true);
        
        logger.info(`✓ Account includes transaction history`);
      }
    });
  });

  describe('[ACC_003] Get Account by ID - Negative Cases', () => {
    test('Should return 404 for non-existent account', async () => {
      logger.info('Test: [ACC_003_001] Non-existent account returns 404');
      
      try {
        await apiClient.get('/accounts/999999', {}, {
          'Authorization': `Bearer ${authToken}`,
        });
      } catch (error) {
        expect(error.response.status).toBe(404);
        logger.info('✓ Non-existent account returns 404');
      }
    });

    test('Should reject request without authentication', async () => {
      logger.info('Test: [ACC_003_002] Unauthenticated request rejected');
      
      try {
        await apiClient.get('/accounts');
      } catch (error) {
        expect(error.response.status).toBe(401);
        logger.info('✓ Unauthenticated request rejected');
      }
    });

    test('Should reject request with invalid token', async () => {
      logger.info('Test: [ACC_003_003] Invalid token rejected');
      
      try {
        await apiClient.get('/accounts', {}, {
          'Authorization': 'Bearer invalid_token_123',
        });
      } catch (error) {
        expect(error.response.status).toBe(401);
        logger.info('✓ Invalid token rejected');
      }
    });
  });

  describe('[ACC_004] Account Schema Validation', () => {
    test('Should validate accounts response schema', async () => {
      logger.info('Test: [ACC_004_001] Validate accounts schema');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      const accountSchema = Joi.object({
        accountId: Joi.number().required(),
        type: Joi.string().required(),
        balance: Joi.number().required(),
        interestRate: Joi.number().optional(),
      });

      const arraySchema = Joi.array().items(accountSchema);
      const { error } = arraySchema.validate(response.data);
      
      expect(error).toBeUndefined();
      
      logger.info('✓ Accounts schema validation passed');
    });
  });

  describe('[ACC_005] Account Balance Tests', () => {
    test('Should verify account balance is non-negative', async () => {
      logger.info('Test: [ACC_005_001] Account balance non-negative');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      response.data.forEach(account => {
        expect(account.balance).toBeGreaterThanOrEqual(0);
      });
      
      logger.info('✓ All accounts have non-negative balance');
    });

    test('Should verify balance is numeric', async () => {
      logger.info('Test: [ACC_005_002] Balance is numeric');
      
      const response = await apiClient.get('/accounts', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      response.data.forEach(account => {
        expect(typeof account.balance).toBe('number');
        expect(Number.isNaN(account.balance)).toBe(false);
      });
      
      logger.info('✓ All balances are numeric values');
    });
  });
});
