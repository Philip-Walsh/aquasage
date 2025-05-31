# AquaSage End-to-End Tests

This directory contains end-to-end tests for the AquaSage application using Cypress with Cucumber (Gherkin) for BDD-style testing.

## Prerequisites

- Node.js 16+
- npm or yarn
- The application running locally or in a test environment

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with the following variables:
```env
CYPRESS_BASE_URL=http://localhost:3000
CYPRESS_API_URL=http://localhost:8000
```

## Running Tests

### Local Development
```bash
npm run test:local
```

### Staging Environment
```bash
npm run test:staging
```

### Production Environment
```bash
npm run test:prod
```

### Open Cypress UI
```bash
npm run cypress:open
```

## Test Structure

- `cypress/features/` - Gherkin feature files
- `cypress/step_definitions/` - Step definitions for features
- `cypress/support/` - Support files and custom commands

## Writing Tests

1. Create a new feature file in `cypress/features/`
2. Write scenarios using Gherkin syntax
3. Create step definitions in `cypress/step_definitions/`
4. Add any custom commands to `cypress/support/e2e.ts`

## Best Practices

1. Use data-testid attributes for selecting elements
2. Keep scenarios focused and atomic
3. Use background steps for common setup
4. Write reusable step definitions
5. Use custom commands for common operations

## Continuous Integration

The tests are configured to run in CI environments. Make sure to set the appropriate environment variables in your CI configuration. 