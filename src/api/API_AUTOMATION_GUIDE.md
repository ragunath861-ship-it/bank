# ParaBank API Automation Framework

## 📋 Overview

This is a comprehensive **API testing framework** for the ParaBank Banking Application. It provides structured, maintainable API automation with focus on:

- ✅ **Feature-based organization** - Each API feature has its own spec file
- ✅ **Authentication handling** - Reusable authentication service
- ✅ **Response validation** - Comprehensive validation utilities
- ✅ **Schema validation** - Joi schema validation
- ✅ **Positive & negative tests** - Complete test coverage
- ✅ **Error handling** - Resilient error management
- ✅ **Logging** - Detailed execution logs
- ✅ **Reusable utilities** - Base URL, headers, auth config

## 🏗️ Architecture

```
src/api/
├── utils/
│   ├── apiClient.js              # Base API client with axios
│   ├── authService.js            # Authentication management
│   └── responseValidator.js      # Response validation utilities
├── specs/
│   ├── 01_authentication.spec.js # Authentication feature tests
│   ├── 02_accounts.spec.js       # Account management tests
│   └── 03_transactions.spec.js   # Transaction management tests
└── testData/
    └── (shared with E2E tests)
```

## 🔐 Authentication

### Supported Authentication Methods

1. **Token-based (JWT)**
```javascript
const authService = new AuthenticationService(baseURL);
const { token } = await authService.login(username, password);
```

2. **Bearer Token**
```javascript
apiClient.get('/endpoint', {}, {
  'Authorization': `Bearer ${token}`
});
```

3. **API Key**
```javascript
apiClient.get('/endpoint', {}, {
  'X-API-Key': apiKey
});
```

### Authentication Flow

```javascript
// 1. Initialize auth service
const authService = new AuthenticationService(
  'https://parabank.parasoft.com/parabank/services'
);

// 2. Login to get token
const response = await authService.login('username', 'password');
const token = response.token;

// 3. Use token for API calls
const accounts = await apiClient.get('/accounts', {}, {
  'Authorization': `Bearer ${token}`
});

// 4. Verify authentication status
const isAuthenticated = await authService.verifyAuth();

// 5. Logout when done
await authService.logout();
```

## 📊 API Endpoints

### Authentication API
**Feature: User authentication**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/login` | POST | Authenticate user |
| `/logout` | POST | End authentication session |
| `/verify-auth` | GET | Verify current authentication |
| `/refresh-token` | POST | Refresh JWT token |

**Test IDs:**
- `[AUTH_001_001]` - `[AUTH_001_004]` - Positive test cases
- `[AUTH_002_001]` - `[AUTH_002_006]` - Negative test cases
- `[AUTH_003_001]` - `[AUTH_003_004]` - Response validation
- `[AUTH_004_001]` - `[AUTH_004_002]` - Logout tests

### Accounts API
**Feature: Account management**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/accounts` | GET | Retrieve all accounts |
| `/accounts/{id}` | GET | Get specific account |
| `/accounts` | POST | Create new account |
| `/accounts/{id}` | PUT | Update account |

**Test IDs:**
- `[ACC_001_001]` - `[ACC_001_004]` - Get accounts
- `[ACC_002_001]` - `[ACC_002_002]` - Get by ID
- `[ACC_003_001]` - `[ACC_003_003]` - Error handling
- `[ACC_004_001]` - Schema validation
- `[ACC_005_001]` - `[ACC_005_002]` - Balance tests

### Transactions API
**Feature: Transaction management**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/transactions` | GET | Retrieve transactions |
| `/transactions/{id}` | GET | Get specific transaction |
| `/transfers` | POST | Transfer funds |
| `/billpay` | POST | Pay bills |

**Test IDs:**
- `[TXN_001_001]` - `[TXN_001_004]` - Get transactions
- `[TXN_002_001]` - `[TXN_002_002]` - Get by ID
- `[TXN_003_001]` - `[TXN_003_002]` - Error handling
- `[TXN_004_001]` - Schema validation
- `[TXN_005_001]` - `[TXN_006_002]` - Transfer tests

## 🚀 Running API Tests

### Run all API tests
```bash
npm run api:test
```

### Run with coverage
```bash
npm run api:test:coverage
```

### Run specific test suite
```bash
npm run api:test -- src/api/specs/01_authentication.spec.js
```

### Run with debugging
```bash
node --inspect-brk node_modules/.bin/jest src/api/specs
```

## 🔧 API Client Usage

### Initialize API Client
```javascript
import APIClient from '../utils/apiClient.js';

const apiClient = new APIClient('https://parabank.parasoft.com/parabank/services');
```

### Make Requests
```javascript
// GET request
const response = await apiClient.get('/accounts', { page: 1 }, headers);

// POST request
const response = await apiClient.post('/transfers', {
  fromAccountId: 123,
  toAccountId: 456,
  amount: 100
}, headers);

// PUT request
const response = await apiClient.put('/accounts/123', updateData, headers);

// DELETE request
const response = await apiClient.delete('/accounts/123', headers);

// PATCH request
const response = await apiClient.patch('/accounts/123', patchData, headers);
```

### Set Authentication
```javascript
apiClient.setAuthToken('jwt_token_here');

// Token automatically added to all subsequent requests
const response = await apiClient.get('/protected-endpoint');

// Clear auth
apiClient.clearAuth();
```

## ✅ Response Validation

### Validate Status Code
```javascript
import { validateStatusCode } from '../utils/responseValidator.js';

validateStatusCode(response, 200, 'Should return success');
```

### Validate Required Fields
```javascript
import { validateRequiredFields } from '../utils/responseValidator.js';

validateRequiredFields(
  response,
  ['id', 'name', 'email'],
  'Response should have user fields'
);
```

### Validate Field Values
```javascript
import { validateFieldValues } from '../utils/responseValidator.js';

validateFieldValues(response, {
  status: 'success',
  code: 200
}, 'Response should have correct values');
```

### Validate Schema with Joi
```javascript
import Joi from 'joi';
import { validateSchema } from '../utils/responseValidator.js';

const userSchema = Joi.object({
  id: Joi.number().required(),
  username: Joi.string().required(),
  email: Joi.string().email().required(),
});

const validatedData = validateSchema(response, userSchema);
```

### Validate Array Length
```javascript
import { validateArrayLength } from '../utils/responseValidator.js';

validateArrayLength(response, 1, 100, 'Should have 1-100 items');
```

### Validate Headers
```javascript
import { validateHeaders } from '../utils/responseValidator.js';

validateHeaders(response, {
  'content-type': 'application/json',
  'authorization': 'Bearer'
}, 'Response should have auth headers');
```

## 📝 Test Structure

### Positive Test Cases
Test expected behavior with valid inputs:
```javascript
describe('[FEATURE_001] Positive Tests', () => {
  test('Should return success with valid data', async () => {
    const response = await apiClient.post('/endpoint', validData);
    expect(response.status).toBe(200);
  });
});
```

### Negative Test Cases
Test error handling with invalid inputs:
```javascript
describe('[FEATURE_002] Negative Tests', () => {
  test('Should reject invalid data', async () => {
    try {
      await apiClient.post('/endpoint', invalidData);
    } catch (error) {
      expect(error.response.status).toBe(400);
    }
  });
});
```

### Response Validation
Validate response structure and schema:
```javascript
describe('[FEATURE_003] Response Validation', () => {
  test('Should return valid response schema', async () => {
    const response = await apiClient.get('/endpoint');
    const validatedData = validateSchema(response, responseSchema);
    expect(validatedData).toBeDefined();
  });
});
```

## 🔄 Example Test Suite

```javascript
import APIClient from '../utils/apiClient.js';
import AuthenticationService from '../utils/authService.js';
import { validateStatusCode, validateSchema } from '../utils/responseValidator.js';
import Joi from 'joi';

describe('Accounts API', () => {
  let apiClient, authService, token;

  beforeAll(async () => {
    apiClient = new APIClient();
    authService = new AuthenticationService(apiClient.baseURL);
    
    const auth = await authService.login('username', 'password');
    token = auth.token;
  });

  test('[ACC_001] Should get all accounts', async () => {
    const response = await apiClient.get('/accounts', {}, {
      'Authorization': `Bearer ${token}`
    });
    
    validateStatusCode(response, 200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  test('[ACC_002] Should validate account schema', async () => {
    const response = await apiClient.get('/accounts', {}, {
      'Authorization': `Bearer ${token}`
    });
    
    const schema = Joi.object({
      accountId: Joi.number().required(),
      balance: Joi.number().required(),
    });
    
    const validatedData = validateSchema(response, schema);
    expect(validatedData).toBeDefined();
  });
});
```

## 🐛 Error Handling

### Common Status Codes

| Status | Meaning | Handling |
|--------|---------|----------|
| 200 | Success | Use response data |
| 400 | Bad Request | Validate input |
| 401 | Unauthorized | Refresh token |
| 404 | Not Found | Verify endpoint |
| 500 | Server Error | Retry or report |

### Error Handling Pattern
```javascript
try {
  const response = await apiClient.get('/endpoint');
  validateStatusCode(response, 200);
  // Process response
} catch (error) {
  if (error.response?.status === 401) {
    // Handle auth error
    await authService.refreshToken();
  } else if (error.response?.status === 404) {
    // Handle not found
    logger.warn('Resource not found');
  } else {
    // Handle other errors
    throw error;
  }
}
```

## 📊 Test Coverage

Target coverage: **80%+**

- **Lines**: 80%
- **Branches**: 75%
- **Functions**: 80%
- **Statements**: 80%

View coverage report:
```bash
npm run api:test:coverage
```

Report located at: `coverage/lcov-report/index.html`

## 🔒 Security Considerations

✅ **Never hardcode credentials** - Use environment variables
✅ **Validate SSL certificates** - In production
✅ **Use HTTPS** - Always use HTTPS for API calls
✅ **Secure token storage** - Don't log tokens
✅ **Request signing** - Implement if required

## 📚 Dependencies

- **axios**: HTTP client
- **joi**: Schema validation
- **jest**: Test framework
- **winston**: Logging

## 🤝 Contributing

Follow guidelines for new API test specs:
1. Create separate spec file for each feature
2. Include positive and negative test cases
3. Validate response schemas
4. Add meaningful test IDs
5. Update this documentation

## 🐛 Troubleshooting

### ECONNREFUSED Error
- Verify API base URL is correct
- Check if API server is running
- Verify network connectivity

### 401 Unauthorized
- Check authentication token
- Verify token expiration
- Refresh token and retry

### Timeout Errors
- Increase timeout in config
- Check network latency
- Verify API server performance

### Schema Validation Failures
- Review response structure
- Update Joi schema
- Check API documentation

---

**Happy API Testing! 🚀**
