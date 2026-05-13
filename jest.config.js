{
  "testEnvironment": "node",
  "testMatch": ["**/specs/**/*.spec.js"],
  "collectCoverageFrom": [
    "src/api/**/*.js",
    "!src/api/**/*.spec.js"
  ],
  "coverageThreshold": {
    "global": {
      "branches": 60,
      "functions": 60,
      "lines": 60,
      "statements": 60
    }
  },
  "testTimeout": 30000,
  "verbose": true,
  "forceExit": true,
  "clearMocks": true
}
