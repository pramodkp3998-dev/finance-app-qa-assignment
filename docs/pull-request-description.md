# QA Automation Assignment - Add Transaction Module

## Overview

This PR adds manual and automated QA coverage for the Finance App Add Transaction module. It introduces a Playwright Page Object Model framework and API validation tests for successful and rejected transaction flows.

## Manual Testing Coverage

- Valid expense and income transactions
- Empty, zero, negative, and non-numeric amounts
- Missing required description
- Cancel behavior
- Decimal precision and large amount boundaries

## UI Automation Coverage

- Valid transaction creation
- Empty amount validation
- Negative amount validation
- Required description validation
- Cancel behavior
- HTML report, trace, screenshot, and video retention on failures

## API Automation Coverage

- Successful transaction creation with HTTP 201
- Transaction response schema validation
- HTTP 400 for invalid amount and missing description
- Created transaction collection retrieval
- Mock API server for isolated, repeatable local execution

## Assumptions

- The Add Transaction module accepts positive amounts and requires a description.
- Categories and transaction types are selected from predefined values.
- API identifiers are server-generated and returned in the response.
- Amounts are represented as numeric values in API payloads.

## Limitations

- UI tests use a purpose-built local HTML fixture instead of a deployed Finance App frontend.
- API tests use an isolated local mock server rather than an external system.
- Authentication and authorization flows are outside the current assignment scope.
- Database persistence and cross-session behavior are not exercised.

## Execution Instructions

```bash
npm install
npx playwright install
npm run test:ui
npm run test:api
npm test
npm run report
```
