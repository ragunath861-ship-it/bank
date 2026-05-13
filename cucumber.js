/**
 * Cucumber Configuration
 * Supports: parallel execution, tags, retry mechanism, reporting
 */

export default {
  require: ['src/steps/**/*.js', 'src/hooks/**/*.js'],
  requireModule: [],
  format: [
    'progress',
    'html:cucumber-report/cucumber-report.html',
    'json:test-results/cucumber-report.json',
    '@cucumber/pretty-formatter'
  ],
  formatOptions: {
    snippetInterface: 'async-await',
  },
  parallel: process.env.PARALLEL_EXECUTION === 'true' ? parseInt(process.env.WORKERS || '4') : 1,
  strict: true,
  dryRun: false,
  failFast: false,
  retry: 1,
  retryTagFilter: '@flaky',
  order: 'random',
  worldParameters: {
    environment: process.env.ENVIRONMENT || 'qa',
  },
};
