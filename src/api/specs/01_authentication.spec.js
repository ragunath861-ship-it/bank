/**
 * Authentication API Specs
 * Tests for authentication endpoints
 * Feature: User authentication
 */

import APIClient from '../utils/apiClient.js';
import AuthenticationService from '../utils/authService.js';
import {
  validateStatusCode,
  validateRequiredFields,
  validateJSON,
} from '../utils/responseValidator.js';
import logger from '../../utils/logger.js';
import Joi from 'joi';

describe('Authentication API - Feature: User Authentication', () => {
  let authService;
  let apiClient;
  const testUser = {
    username: 'john',
    password: 'demo',
  };

  beforeAll(() => {
    logger.info('=== Authentication API Test Suite Started ===');
    apiClient = new APIClient();
    authService = new AuthenticationService(apiClient.baseURL);
  });

  afterAll(() => {
    logger.info('=== Authentication API Test Suite Completed ===');
  });

  describe('[AUTH_001] Positive Test Cases', () => {
    test('Should successfully authenticate valid user', async () => {
      logger.info('Test: [AUTH_001_001] Valid user authentication');
      
      const response = await authService.login(testUser.username, testUser.password);
      
      expect(response).toBeDefined();
      expect(response.token).toBeDefined();
      expect(response.userId).toBeDefined();
      
      logger.info('✓ Valid user authentication successful');
    });

    test('Should return valid JWT token', async () => {
      logger.info('Test: [AUTH_001_002] JWT token format validation');
      
      const response = await authService.login(testUser.username, testUser.password);
      
      // JWT token structure: header.payload.signature
      const tokenParts = response.token.split('.');
      expect(tokenParts.length).toBe(3);
      
      logger.info('✓ JWT token format is valid');
    });

    test('Should include user information in response', async () => {
      logger.info('Test: [AUTH_001_003] User information in response');
      
      const response = await authService.login(testUser.username, testUser.password);
      
      expect(response.user).toBeDefined();
      expect(response.user.username).toBe(testUser.username);
      
      logger.info('✓ User information included in response');
    });

    test('Should verify authentication status after login', async () => {
      logger.info('Test: [AUTH_001_004] Verify auth after login');
      
      await authService.login(testUser.username, testUser.password);
      const isAuthenticated = await authService.verifyAuth();
      
      expect(isAuthenticated).toBe(true);
      
      logger.info('✓ Authentication verification passed');
    });
  });

  describe('[AUTH_002] Negative Test Cases', () => {
    test('Should fail with invalid username', async () => {
      logger.info('Test: [AUTH_002_001] Invalid username');
      
      const invalidUser = {
        username: 'invaliduser',
        password: testUser.password,
      };

      await expect(authService.login(invalidUser.username, invalidUser.password))
        .rejects.toThrow();
      
      logger.info('✓ Invalid username rejection confirmed');
    });

    test('Should fail with invalid password', async () => {
      logger.info('Test: [AUTH_002_002] Invalid password');
      
      const invalidCredentials = {
        username: testUser.username,
        password: 'wrongpassword',
      };

      await expect(authService.login(invalidCredentials.username, invalidCredentials.password))
        .rejects.toThrow();
      
      logger.info('✓ Invalid password rejection confirmed');
    });

    test('Should fail with empty username', async () => {
      logger.info('Test: [AUTH_002_003] Empty username');
      
      await expect(authService.login('', testUser.password))
        .rejects.toThrow();
      
      logger.info('✓ Empty username rejection confirmed');
    });

    test('Should fail with empty password', async () => {
      logger.info('Test: [AUTH_002_004] Empty password');
      
      await expect(authService.login(testUser.username, ''))
        .rejects.toThrow();
      
      logger.info('✓ Empty password rejection confirmed');
    });

    test('Should fail with missing username field', async () => {
      logger.info('Test: [AUTH_002_005] Missing username field');
      
      const response = await apiClient.post('/login', {
        password: testUser.password,
      });

      expect(response.status).toBe(400);
      
      logger.info('✓ Missing username field validation confirmed');
    });

    test('Should fail with missing password field', async () => {
      logger.info('Test: [AUTH_002_006] Missing password field');
      
      const response = await apiClient.post('/login', {
        username: testUser.username,
      });

      expect(response.status).toBe(400);
      
      logger.info('✓ Missing password field validation confirmed');
    });
  });

  describe('[AUTH_003] Response Validation', () => {
    test('Should return response with correct status code', async () => {
      logger.info('Test: [AUTH_003_001] Correct status code');
      
      const response = await apiClient.post('/login', {
        username: testUser.username,
        password: testUser.password,
      });

      validateStatusCode(response, 200, 'Authentication successful');
      
      logger.info('✓ Status code validation passed');
    });

    test('Should return valid JSON response', async () => {
      logger.info('Test: [AUTH_003_002] Valid JSON response');
      
      const response = await apiClient.post('/login', {
        username: testUser.username,
        password: testUser.password,
      });

      validateJSON(response, 'Response should be valid JSON');
      
      logger.info('✓ JSON validation passed');
    });

    test('Should include all required fields in response', async () => {
      logger.info('Test: [AUTH_003_003] Required fields in response');
      
      const response = await apiClient.post('/login', {
        username: testUser.username,
        password: testUser.password,
      });

      validateRequiredFields(
        response,
        ['token', 'userId', 'user'],
        'Response should include token, userId, and user'
      );
      
      logger.info('✓ Required fields validation passed');
    });

    test('Should validate response schema', async () => {
      logger.info('Test: [AUTH_003_004] Response schema validation');
      
      const response = await apiClient.post('/login', {
        username: testUser.username,
        password: testUser.password,
      });

      const authSchema = Joi.object({
        token: Joi.string().required(),
        userId: Joi.number().required(),
        user: Joi.object({
          username: Joi.string().required(),
          email: Joi.string().optional(),
        }).required(),
      });

      const validatedData = authSchema.validate(response.data);
      expect(validatedData.error).toBeUndefined();
      
      logger.info('✓ Schema validation passed');
    });
  });

  describe('[AUTH_004] Logout Tests', () => {
    test('Should successfully logout authenticated user', async () => {
      logger.info('Test: [AUTH_004_001] Successful logout');
      
      await authService.login(testUser.username, testUser.password);
      await authService.logout();

      expect(authService.getAuthToken()).toBeNull();
      
      logger.info('✓ Logout successful');
    });

    test('Should clear auth token on logout', async () => {
      logger.info('Test: [AUTH_004_002] Auth token cleared');
      
      await authService.login(testUser.username, testUser.password);
      expect(authService.getAuthToken()).not.toBeNull();
      
      await authService.logout();
      expect(authService.getAuthToken()).toBeNull();
      
      logger.info('✓ Auth token cleared on logout');
    });
  });
});
