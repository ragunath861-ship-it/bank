/**
 * API Client Utility
 * Handles all API communication
 * Manages authentication, base URL, common headers
 */

import axios from 'axios';
import logger from '../../utils/logger.js';
import { config } from '../../config/config.js';

class APIClient {
  constructor(baseURL = config.apiBaseURL) {
    this.baseURL = baseURL;
    this.authToken = null;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: config.apiTimeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'ParaBank-BDD-Automation/1.0',
      },
    });

    // Add response interceptor for logging
    this.client.interceptors.response.use(
      response => {
        logger.info(`✓ API Response: ${response.config.method.toUpperCase()} ${response.config.url} - Status: ${response.status}`);
        return response;
      },
      error => {
        if (error.response) {
          logger.error(`✗ API Error: ${error.response.config.method.toUpperCase()} ${error.response.config.url} - Status: ${error.response.status}`);
          logger.error(`Error details: ${JSON.stringify(error.response.data)}`);
        } else {
          logger.error(`✗ API Error: ${error.message}`);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Set authentication token
   */
  setAuthToken(token) {
    this.authToken = token;
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    logger.info(`Auth token set`);
  }

  /**
   * Clear authentication
   */
  clearAuth() {
    this.authToken = null;
    delete this.client.defaults.headers.common['Authorization'];
    logger.info(`Auth token cleared`);
  }

  /**
   * GET request
   */
  async get(endpoint, params = {}, headers = {}) {
    try {
      logger.info(`GET ${endpoint}`);
      const response = await this.client.get(endpoint, {
        params,
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * POST request
   */
  async post(endpoint, data = {}, headers = {}) {
    try {
      logger.info(`POST ${endpoint} - Payload: ${JSON.stringify(data)}`);
      const response = await this.client.post(endpoint, data, {
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * PUT request
   */
  async put(endpoint, data = {}, headers = {}) {
    try {
      logger.info(`PUT ${endpoint} - Payload: ${JSON.stringify(data)}`);
      const response = await this.client.put(endpoint, data, {
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * DELETE request
   */
  async delete(endpoint, headers = {}) {
    try {
      logger.info(`DELETE ${endpoint}`);
      const response = await this.client.delete(endpoint, {
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * PATCH request
   */
  async patch(endpoint, data = {}, headers = {}) {
    try {
      logger.info(`PATCH ${endpoint} - Payload: ${JSON.stringify(data)}`);
      const response = await this.client.patch(endpoint, data, {
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Validate response status
   */
  validateStatus(response, expectedStatus) {
    if (response.status !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus}, but got ${response.status}`
      );
    }
    logger.info(`✓ Status code validated: ${response.status}`);
  }

  /**
   * Validate response structure
   */
  validateResponseStructure(response, requiredFields) {
    const data = response.data;
    requiredFields.forEach(field => {
      if (!(field in data)) {
        throw new Error(`Required field missing in response: ${field}`);
      }
    });
    logger.info(`✓ Response structure validated`);
  }

  /**
   * Validate response schema
   */
  validateResponseSchema(response, schema) {
    const { error, value } = schema.validate(response.data);
    if (error) {
      throw new Error(`Schema validation failed: ${error.message}`);
    }
    logger.info(`✓ Response schema validated`);
    return value;
  }
}

export default APIClient;
