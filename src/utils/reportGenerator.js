/**
 * Report Generator
 * Creates HTML and JSON reports from test results
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Generate HTML report from JSON results
 */
export async function generateHTMLReport() {
  try {
    const jsonReportPath = './test-results/cucumber-report.json';
    const htmlReportPath = './cucumber-report/report.html';

    if (!fs.existsSync(jsonReportPath)) {
      logger.warn('JSON report not found');
      return;
    }

    const report = fs.readFileSync(jsonReportPath, 'utf-8');
    const features = JSON.parse(report);

    // Calculate statistics
    const stats = calculateStats(features);

    // Generate HTML
    const html = generateHTMLContent(stats, features);

    // Write HTML report
    fs.writeFileSync(htmlReportPath, html);
    logger.info(`HTML report generated: ${htmlReportPath}`);

    return htmlReportPath;
  } catch (error) {
    logger.error(`Failed to generate HTML report: ${error.message}`);
    throw error;
  }
}

/**
 * Calculate test statistics
 */
function calculateStats(features) {
  let totalScenarios = 0;
  let passedScenarios = 0;
  let failedScenarios = 0;
  let skippedScenarios = 0;
  let totalSteps = 0;
  let passedSteps = 0;
  let failedSteps = 0;
  let skippedSteps = 0;

  features.forEach(feature => {
    feature.elements.forEach(element => {
      totalScenarios++;
      let scenarioPassed = true;

      element.steps.forEach(step => {
        totalSteps++;
        if (step.result.status === 'passed') {
          passedSteps++;
        } else if (step.result.status === 'failed') {
          failedSteps++;
          scenarioPassed = false;
        } else if (step.result.status === 'skipped') {
          skippedSteps++;
        }
      });

      if (scenarioPassed) {
        passedScenarios++;
      } else {
        failedScenarios++;
      }
    });
  });

  return {
    totalScenarios,
    passedScenarios,
    failedScenarios,
    skippedScenarios,
    totalSteps,
    passedSteps,
    failedSteps,
    skippedSteps,
    passPercentage: ((passedScenarios / totalScenarios) * 100).toFixed(2),
    timestamp: new Date().toISOString(),
  };
}

/**
 * Generate HTML content
 */
function generateHTMLContent(stats, features) {
  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>ParaBank Test Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }
        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
        }
        .timestamp {
            opacity: 0.9;
            font-size: 14px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 40px;
            background: #f8f9fa;
        }
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-left: 4px solid #667eea;
        }
        .stat-card.passed {
            border-left-color: #28a745;
        }
        .stat-card.failed {
            border-left-color: #dc3545;
        }
        .stat-card.skipped {
            border-left-color: #ffc107;
        }
        .stat-value {
            font-size: 28px;
            font-weight: bold;
            color: #667eea;
            margin-bottom: 5px;
        }
        .stat-label {
            font-size: 14px;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .stat-card.passed .stat-value {
            color: #28a745;
        }
        .stat-card.failed .stat-value {
            color: #dc3545;
        }
        .content {
            padding: 40px;
        }
        .feature {
            margin-bottom: 30px;
            border: 1px solid #ddd;
            border-radius: 8px;
            overflow: hidden;
        }
        .feature-header {
            background: #f8f9fa;
            padding: 15px 20px;
            border-bottom: 1px solid #ddd;
            cursor: pointer;
        }
        .feature-header h3 {
            font-size: 16px;
            color: #333;
        }
        .feature-body {
            padding: 20px;
        }
        .scenario {
            margin-bottom: 15px;
            padding: 10px;
            border-left: 4px solid #ddd;
            background: #f9f9f9;
        }
        .scenario.passed {
            border-left-color: #28a745;
            background: #f0f9f7;
        }
        .scenario.failed {
            border-left-color: #dc3545;
            background: #fdf5f5;
        }
        .scenario.skipped {
            border-left-color: #ffc107;
            background: #fef9f0;
        }
        .scenario-name {
            font-weight: 500;
            margin-bottom: 5px;
        }
        .scenario-status {
            font-size: 12px;
            padding: 2px 8px;
            border-radius: 3px;
            display: inline-block;
            margin-top: 5px;
        }
        .scenario-status.passed {
            background: #28a745;
            color: white;
        }
        .scenario-status.failed {
            background: #dc3545;
            color: white;
        }
        .scenario-status.skipped {
            background: #ffc107;
            color: black;
        }
        .footer {
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
            border-top: 1px solid #ddd;
        }
        .progress-bar {
            width: 100%;
            height: 6px;
            background: #e9ecef;
            border-radius: 3px;
            overflow: hidden;
            margin-top: 10px;
        }
        .progress-fill {
            height: 100%;
            background: #28a745;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>ParaBank Test Report</h1>
            <div class="timestamp">Generated: ${stats.timestamp}</div>
        </div>
        
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value">${stats.totalScenarios}</div>
                <div class="stat-label">Total Scenarios</div>
            </div>
            <div class="stat-card passed">
                <div class="stat-value">${stats.passedScenarios}</div>
                <div class="stat-label">Passed</div>
            </div>
            <div class="stat-card failed">
                <div class="stat-value">${stats.failedScenarios}</div>
                <div class="stat-label">Failed</div>
            </div>
            <div class="stat-card skipped">
                <div class="stat-value">${stats.skippedScenarios}</div>
                <div class="stat-label">Skipped</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.passPercentage}%</div>
                <div class="stat-label">Pass Rate</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.passPercentage}%"></div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.totalSteps}</div>
                <div class="stat-label">Total Steps</div>
            </div>
        </div>
        
        <div class="content">
            ${features.map(feature => `
                <div class="feature">
                    <div class="feature-header">
                        <h3>${feature.name}</h3>
                    </div>
                    <div class="feature-body">
                        ${feature.elements.map(element => {
                            const allPassed = element.steps.every(s => s.result.status === 'passed');
                            const anyFailed = element.steps.some(s => s.result.status === 'failed');
                            const status = anyFailed ? 'failed' : allPassed ? 'passed' : 'skipped';
                            
                            return `
                                <div class="scenario ${status}">
                                    <div class="scenario-name">${element.name}</div>
                                    <span class="scenario-status ${status}">${status.toUpperCase()}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="footer">
            <p>ParaBank BDD Test Automation Framework | Environment: ${process.env.ENVIRONMENT || 'qa'}</p>
            <p>For detailed logs, check: ./test-results/logs/</p>
        </div>
    </div>
</body>
</html>
  `;
}

// Generate report if this is run directly
if (process.argv[1].endsWith('reportGenerator.js')) {
  generateHTMLReport().catch(error => {
    logger.error(`Error: ${error.message}`);
    process.exit(1);
  });
}

export default {
  generateHTMLReport,
};
