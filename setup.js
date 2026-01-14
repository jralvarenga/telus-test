#!/usr/bin/env node

/**
 * This script helps with installing dependencies for both newer and older versions of React Native and Expo.
 * It provides fallback mechanisms and compatibility fixes.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

console.log(`${colors.cyan}Starting TodoAppCodeChallenge setup...${colors.reset}`);

// Backup package-lock.json if it exists
if (fs.existsSync('package-lock.json')) {
  console.log(`${colors.yellow}Backing up package-lock.json...${colors.reset}`);
  fs.copyFileSync('package-lock.json', 'package-lock.json.bak');
}

// Install required babel plugins for compatibility
console.log(`${colors.cyan}Installing Babel plugins for compatibility...${colors.reset}`);
try {
  execSync('npm install --save-dev @babel/plugin-proposal-export-namespace-from @babel/plugin-proposal-decorators @babel/plugin-proposal-class-properties @babel/plugin-proposal-private-methods @babel/plugin-proposal-private-property-in-object', { stdio: 'inherit' });
} catch (error) {
  console.error(`${colors.red}Failed to install Babel plugins. Trying with legacy-peer-deps...${colors.reset}`);
  try {
    execSync('npm install --save-dev --legacy-peer-deps @babel/plugin-proposal-export-namespace-from @babel/plugin-proposal-decorators @babel/plugin-proposal-class-properties @babel/plugin-proposal-private-methods @babel/plugin-proposal-private-property-in-object', { stdio: 'inherit' });
  } catch (innerError) {
    console.error(`${colors.red}Failed to install Babel plugins even with legacy-peer-deps. Please install them manually.${colors.reset}`);
  }
}

// Install main dependencies
console.log(`${colors.cyan}Installing main dependencies...${colors.reset}`);
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log(`${colors.green}Dependencies installed successfully!${colors.reset}`);
} catch (error) {
  console.error(`${colors.red}Failed to install dependencies. Trying with legacy-peer-deps...${colors.reset}`);
  try {
    execSync('npm install --legacy-peer-deps', { stdio: 'inherit' });
    console.log(`${colors.green}Dependencies installed successfully with legacy-peer-deps!${colors.reset}`);
  } catch (innerError) {
    console.error(`${colors.red}Failed to install dependencies even with legacy-peer-deps.${colors.reset}`);
    console.log(`${colors.yellow}Please try manually with: npm install --legacy-peer-deps${colors.reset}`);
  }
}

console.log(`${colors.green}Setup completed!${colors.reset}`);
console.log(`${colors.cyan}You can now run the app with: npm start${colors.reset}`);
