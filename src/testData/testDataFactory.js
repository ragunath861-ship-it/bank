/**
 * Test Data Factory
 * Generates realistic test data dynamically
 * Avoids hardcoding any values
 */

import logger from '../utils/logger.js';

/**
 * Generate random username
 */
export function generateUsername() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `testuser_${timestamp}_${random}`;
}

/**
 * Generate random email
 */
export function generateEmail() {
  const username = generateUsername();
  return `${username}@testbank.com`;
}

/**
 * Generate random password meeting requirements
 */
export function generatePassword() {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '!@#$%^&*';
  
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  const allChars = uppercase + lowercase + numbers + special;
  for (let i = password.length; i < 10; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

/**
 * Generate random SSN
 */
export function generateSSN() {
  const part1 = String(Math.floor(Math.random() * 900) + 100);
  const part2 = String(Math.floor(Math.random() * 90) + 10);
  const part3 = String(Math.floor(Math.random() * 9000) + 1000);
  return `${part1}-${part2}-${part3}`;
}

/**
 * Generate random phone number
 */
export function generatePhoneNumber() {
  const area = String(Math.floor(Math.random() * 900) + 100);
  const exchange = String(Math.floor(Math.random() * 900) + 100);
  const line = String(Math.floor(Math.random() * 9000) + 1000);
  return `(${area}) ${exchange}-${line}`;
}

/**
 * Generate random ZIP code
 */
export function generateZipCode() {
  return String(Math.floor(Math.random() * 90000) + 10000);
}

/**
 * Generate random amount
 */
export function generateRandomAmount(min = 10, max = 1000) {
  return (Math.random() * (max - min) + min).toFixed(2);
}

/**
 * Generate random account number
 */
export function generateAccountNumber() {
  return String(Math.floor(Math.random() * 900000000000000) + 100000000000000);
}

/**
 * Generate user registration data
 */
export function generateUserData() {
  const firstName = `Test${Math.floor(Math.random() * 999)}`;
  const lastName = `User${Math.floor(Math.random() * 999)}`;
  
  return {
    firstName,
    lastName,
    address: `${Math.floor(Math.random() * 9999)} Test Street`,
    city: 'Test City',
    state: 'TC',
    zipCode: generateZipCode(),
    phone: generatePhoneNumber(),
    ssn: generateSSN(),
    username: generateUsername(),
    password: generatePassword(),
  };
}

/**
 * Generate payee data
 */
export function generatePayeeData() {
  return {
    name: `Payee${Math.floor(Math.random() * 999)}`,
    address: `${Math.floor(Math.random() * 9999)} Payee Street`,
    city: 'Payee City',
    state: 'PC',
    zip: generateZipCode(),
    phone: generatePhoneNumber(),
  };
}

/**
 * Generate bill payment data
 */
export function generateBillPaymentData(fromAccount = '13344', amount = null) {
  return {
    payeeAccountNumber: generateAccountNumber(),
    fromAccount,
    amount: amount || generateRandomAmount(50, 500),
    payDate: new Date().toISOString().split('T')[0],
  };
}

/**
 * Generate transfer data
 */
export function generateTransferData(fromAccount = '13344', toAccount = '13645') {
  return {
    fromAccount,
    toAccount,
    amount: generateRandomAmount(50, 500),
  };
}

logger.info('Test data factory loaded');
