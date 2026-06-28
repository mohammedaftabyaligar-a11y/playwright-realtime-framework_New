# Playwright Automation Framework

This project is a modern Playwright + TypeScript automation framework for Web UI and API testing with a Page Object Model architecture.

## Highlights

- Page Object Model (POM) architecture for scalability
- Web automation for Amazon search flows
- API endpoint validation and schema checks
- Smoke suite for fast health checks
- HTML reporting with screenshot capture on failures

## Project structure

- `pages/` - page object classes for reusable UI behavior
- `fixtures/` - shared Playwright fixtures and test setup
- `tests/smoke/` - smoke validation flows
- `tests/api/` - dedicated API endpoint tests
- `tests/` - functional UI test scenarios
- `utils/` - helper utilities and API client abstraction

## What’s included

- `tests/smoke/amazonHome.spec.ts` - landing page smoke coverage
- `tests/api/` - endpoint validation, status checks, search tests, schema validation, auth
- `tests/searchProduct.spec.ts` - Amazon search flow verification
- `tests/productDetails.spec.ts` - product details page validation
- `tests/directSearch.spec.ts` - direct search URL testing

## Getting started

1.  Install dependencies:
    npm install
2.  Install Playwright browser binaries:
    npm run install:playwright
3.  Run smoke tests:
    npm run test:smoke
4.  Run API tests:
    npm run test:api
5.  Run the full Playwright suite:
    npm test

## Useful commands

- npm run test:headed
- npm run test:debug
- npm run test:api
- npm run show-report
- npm run typecheck
