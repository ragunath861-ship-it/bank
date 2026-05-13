/**
 * Authentication Service
 * Handles API authentication
 * Supports various authentication mechanisms
 */

import APIClient from './apiClient.js';
import logger from '../../utils/logger.js';

class AuthenticationService {
  constructor(baseURL) {
    this.apiClient = new APIClient(baseURL);
    this.authToken = null;
    this.userId = null;
  }

  /**
   * Login with credentials
   * Returns authentication token
   */
  async login(username, password) {
    try {
      logger.info(`Authenticating user: ${username}`);
      
      const response = await this.apiClient.post('/login', {
        username,
        password,
      });

      if (response.status === 200 && response.data.token) {
        this.authToken = response.data.token;
        this.userId = response.data.userId;
        
        this.apiClient.setAuthToken(this.authToken);
        
        logger.info(`✓ Authentication successful. Token: ${this.authToken.substring(0, 20)}...`);
        return {
          token: this.authToken,
          userId: this.userId,
          user: response.data.user || {},
        };
      } else {
        throw new Error('Authentication failed: Invalid response');
      }
    } catch (error) {
      logger.error(`Authentication failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Logout
   */
  async logout() {
    try {
      logger.info(`Logging out user`);
      
      if (!this.authToken) {
        logger.warn('No active authentication token');
        return;
      }

      await this.apiClient.post('/logout', {});
      
      this.authToken = null;
      this.userId = null;
      this.apiClient.clearAuth();
      
      logger.info(`✓ Logout successful`);
    } catch (error) {
      logger.error(`Logout failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get current auth token
   */
  getAuthToken() {
    return this.authToken;
  }

  /**
   * Get current user ID
   */
  getUserId() {
    return this.userId;
  }

  /**
   * Verify authentication status
   */
  async verifyAuth() {
    try {
      if (!this.authToken) {
        throw new Error('No active authentication token');
      }

      logger.info(`Verifying authentication`);
      const response = await this.apiClient.get('/verify-auth');
      
      if (response.status === 200) {
        logger.info(`✓ Authentication verified`);
        return true;
      }
    } catch (error) {
      logger.error(`Authentication verification failed: ${error.message}`);
      return false;
    }
  }

  /**
   * Refresh authentication token
   */
  async refreshToken() {
    try {
      logger.info(`Refreshing authentication token`);
      
      if (!this.authToken) {
        throw new Error('No active authentication token to refresh');
      }

      const response = await this.apiClient.post('/refresh-token', {});

      if (response.status === 200 && response.data.token) {
        this.authToken = response.data.token;
        this.apiClient.setAuthToken(this.authToken);
        
        logger.info(`✓ Token refreshed successfully`);
        return this.authToken;
      } else {
        throw new Error('Token refresh failed');
      }
    } catch (error) {
      logger.error(`Token refresh failed: ${error.message}`);
      throw error;
    }
  }
}

export default AuthenticationService;
