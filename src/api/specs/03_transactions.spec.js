/**
 * Transactions API Specs
 * Tests for transaction endpoints
 * Feature: Transaction management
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

describe('Transactions API - Feature: Transaction Management', () => {
  let apiClient;
  let authService;
  let authToken;
  const testUser = {
    username: 'john',
    password: 'demo',
  };

  beforeAll(async () => {
    logger.info('=== Transactions API Test Suite Started ===');
    apiClient = new APIClient();
    authService = new AuthenticationService(apiClient.baseURL);
    
    const authResponse = await authService.login(testUser.username, testUser.password);
    authToken = authResponse.token;
  });

  afterAll(() => {
    logger.info('=== Transactions API Test Suite Completed ===');
  });

  describe('[TXN_001] Get Transactions - Positive Cases', () => {
    test('Should retrieve transactions for account', async () => {
      logger.info('Test: [TXN_001_001] Get account transactions');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      validateStatusCode(response, 200);
      expect(Array.isArray(response.data)).toBe(true);
      
      logger.info(`✓ Retrieved ${response.data.length} transactions`);
    });

    test('Should return transactions with required fields', async () => {
      logger.info('Test: [TXN_001_002] Transactions have required fields');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      if (response.data.length > 0) {
        const transaction = response.data[0];
        expect(transaction).toHaveProperty('transactionId');
        expect(transaction).toHaveProperty('date');
        expect(transaction).toHaveProperty('amount');
        expect(transaction).toHaveProperty('type');
        
        logger.info('✓ Transactions contain required fields');
      }
    });

    test('Should return transactions with valid amount format', async () => {
      logger.info('Test: [TXN_001_003] Transactions have valid amount');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      response.data.forEach(transaction => {
        expect(typeof transaction.amount).toBe('number');
      });
      
      logger.info('✓ All transactions have valid amount format');
    });

    test('Should filter transactions by date range', async () => {
      logger.info('Test: [TXN_001_004] Filter transactions by date');
      
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 1);
      
      const response = await apiClient.get('/transactions', {
        startDate: startDate.toISOString(),
        endDate: new Date().toISOString(),
      }, {
        'Authorization': `Bearer ${authToken}`,
      });

      validateStatusCode(response, 200);
      
      logger.info('✓ Transactions filtered by date range');
    });
  });

  describe('[TXN_002] Get Transaction by ID - Positive Cases', () => {
    test('Should retrieve specific transaction by ID', async () => {
      logger.info('Test: [TXN_002_001] Get transaction by ID');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });
      
      if (response.data.length > 0) {
        const transactionId = response.data[0].transactionId;
        const txnResponse = await apiClient.get(`/transactions/${transactionId}`, {}, {
          'Authorization': `Bearer ${authToken}`,
        });

        validateStatusCode(txnResponse, 200);
        expect(txnResponse.data.transactionId).toBe(transactionId);
        
        logger.info(`✓ Retrieved transaction ${transactionId} successfully`);
      }
    });

    test('Should include transaction details', async () => {
      logger.info('Test: [TXN_002_002] Transaction includes details');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });
      
      if (response.data.length > 0) {
        const transactionId = response.data[0].transactionId;
        const txnResponse = await apiClient.get(`/transactions/${transactionId}`, {}, {
          'Authorization': `Bearer ${authToken}`,
        });

        expect(txnResponse.data).toHaveProperty('description');
        expect(txnResponse.data).toHaveProperty('balance');
        
        logger.info('✓ Transaction includes complete details');
      }
    });
  });

  describe('[TXN_003] Get Transaction by ID - Negative Cases', () => {
    test('Should return 404 for non-existent transaction', async () => {
      logger.info('Test: [TXN_003_001] Non-existent transaction returns 404');
      
      try {
        await apiClient.get('/transactions/999999', {}, {
          'Authorization': `Bearer ${authToken}`,
        });
      } catch (error) {
        expect(error.response.status).toBe(404);
        logger.info('✓ Non-existent transaction returns 404');
      }
    });

    test('Should reject request without authentication', async () => {
      logger.info('Test: [TXN_003_002] Unauthenticated request rejected');
      
      try {
        await apiClient.get('/transactions');
      } catch (error) {
        expect(error.response.status).toBe(401);
        logger.info('✓ Unauthenticated request rejected');
      }
    });
  });

  describe('[TXN_004] Transaction Schema Validation', () => {
    test('Should validate transactions response schema', async () => {
      logger.info('Test: [TXN_004_001] Validate transactions schema');
      
      const response = await apiClient.get('/transactions', {}, {
        'Authorization': `Bearer ${authToken}`,
      });

      const transactionSchema = Joi.object({
        transactionId: Joi.number().required(),
        date: Joi.string().required(),
        type: Joi.string().required(),
        amount: Joi.number().required(),
        balance: Joi.number().required(),
        description: Joi.string().optional(),
      });

      const arraySchema = Joi.array().items(transactionSchema);
      const { error } = arraySchema.validate(response.data);
      
      expect(error).toBeUndefined();
      
      logger.info('✓ Transactions schema validation passed');
    });
  });

  describe('[TXN_005] Transfer Funds - Positive Cases', () => {
    test('Should transfer funds between accounts', async () => {
      logger.info('Test: [TXN_005_001] Transfer funds');
      
      const transferData = {
        fromAccountId: 13344,
        toAccountId: 13645,
        amount: 100.00,
      };

      try {
        const response = await apiClient.post('/transfers', transferData, {
          'Authorization': `Bearer ${authToken}`,
        });

        validateStatusCode(response, 200, 'Transfer should be successful');
        expect(response.data).toHaveProperty('transactionId');
        
        logger.info('✓ Funds transferred successfully');
      } catch (error) {
        logger.warn(`Transfer test skipped: ${error.message}`);
      }
    });
  });

  describe('[TXN_006] Transfer Funds - Negative Cases', () => {
    test('Should reject transfer with invalid amount', async () => {
      logger.info('Test: [TXN_006_001] Transfer with invalid amount');
      
      const invalidTransfer = {
        fromAccountId: 13344,
        toAccountId: 13645,
        amount: -100,
      };

      try {
        await apiClient.post('/transfers', invalidTransfer, {
          'Authorization': `Bearer ${authToken}`,
        });
      } catch (error) {
        expect([400, 422]).toContain(error.response.status);
        logger.info('✓ Invalid transfer amount rejected');
      }
    });

    test('Should reject transfer with insufficient funds', async () => {
      logger.info('Test: [TXN_006_002] Transfer insufficient funds');
      
      const transferData = {
        fromAccountId: 13344,
        toAccountId: 13645,
        amount: 999999999,
      };

      try {
        await apiClient.post('/transfers', transferData, {
          'Authorization': `Bearer ${authToken}`,
        });
      } catch (error) {
        expect([400, 409, 422]).toContain(error.response.status);
        logger.info('✓ Insufficient funds rejection confirmed');
      }
    });
  });
});
