/**
 * Response Validation Utilities
 * Validates API responses
 */

import Joi from 'joi';
import logger from '../../utils/logger.js';

/**
 * Validate response status code
 */
export function validateStatusCode(response, expectedStatus, message = '') {
  if (response.status !== expectedStatus) {
    throw new Error(
      `Expected status ${expectedStatus}, received ${response.status}. ${message}`
    );
  }
  logger.info(`✓ Status code validation passed: ${response.status}`);
}

/**
 * Validate response contains required fields
 */
export function validateRequiredFields(response, requiredFields, message = '') {
  const data = response.data;
  const missingFields = [];

  requiredFields.forEach(field => {
    if (!(field in data)) {
      missingFields.push(field);
    }
  });

  if (missingFields.length > 0) {
    throw new Error(
      `Missing required fields: ${missingFields.join(', ')}. ${message}`
    );
  }
  logger.info(`✓ Required fields validation passed`);
}

/**
 * Validate response field values
 */
export function validateFieldValues(response, fieldValidations, message = '') {
  const data = response.data;
  const errors = [];

  Object.entries(fieldValidations).forEach(([field, expectedValue]) => {
    if (data[field] !== expectedValue) {
      errors.push(
        `Field "${field}": expected "${expectedValue}", got "${data[field]}"`
      );
    }
  });

  if (errors.length > 0) {
    throw new Error(`Field value validation failed: ${errors.join('; ')}. ${message}`);
  }
  logger.info(`✓ Field values validation passed`);
}

/**
 * Validate response against Joi schema
 */
export function validateSchema(response, schema, message = '') {
  const { error, value } = schema.validate(response.data);
  if (error) {
    throw new Error(`Schema validation failed: ${error.details[0].message}. ${message}`);
  }
  logger.info(`✓ Response schema validation passed`);
  return value;
}

/**
 * Validate response is JSON
 */
export function validateJSON(response, message = '') {
  if (typeof response.data !== 'object') {
    throw new Error(`Response is not valid JSON. ${message}`);
  }
  logger.info(`✓ JSON validation passed`);
}

/**
 * Validate response has expected data type
 */
export function validateDataType(response, expectedType, message = '') {
  const actualType = Array.isArray(response.data) ? 'array' : typeof response.data;
  if (actualType !== expectedType) {
    throw new Error(
      `Expected data type "${expectedType}", got "${actualType}". ${message}`
    );
  }
  logger.info(`✓ Data type validation passed: ${actualType}`);
}

/**
 * Validate array response has minimum items
 */
export function validateArrayLength(response, minLength, maxLength = null, message = '') {
  if (!Array.isArray(response.data)) {
    throw new Error(`Response is not an array. ${message}`);
  }

  const length = response.data.length;

  if (length < minLength) {
    throw new Error(
      `Array has ${length} items, expected minimum ${minLength}. ${message}`
    );
  }

  if (maxLength !== null && length > maxLength) {
    throw new Error(
      `Array has ${length} items, expected maximum ${maxLength}. ${message}`
    );
  }

  logger.info(`✓ Array length validation passed: ${length} items`);
}

/**
 * Validate response headers
 */
export function validateHeaders(response, expectedHeaders, message = '') {
  const errors = [];

  Object.entries(expectedHeaders).forEach(([header, expectedValue]) => {
    const actualValue = response.headers[header.toLowerCase()];
    if (!actualValue || !actualValue.includes(expectedValue)) {
      errors.push(`Header "${header}": expected to contain "${expectedValue}"`);
    }
  });

  if (errors.length > 0) {
    throw new Error(`Header validation failed: ${errors.join('; ')}. ${message}`);
  }
  logger.info(`✓ Headers validation passed`);
}

/**
 * Validate response time
 */
export function validateResponseTime(response, maxTimeMs, message = '') {
  // Note: axios doesn't provide timing, so you'd need to measure externally
  logger.info(`Response time validation can be measured externally. ${message}`);
}

export default {
  validateStatusCode,
  validateRequiredFields,
  validateFieldValues,
  validateSchema,
  validateJSON,
  validateDataType,
  validateArrayLength,
  validateHeaders,
  validateResponseTime,
};
