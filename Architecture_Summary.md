# Amazon Playwright Framework Architecture

## Overview

This repository is a Playwright automation framework for testing Amazon search behavior. It follows a simple Page Object Model design to separate test steps from page interactions.

## Main components

- `playwright.config.ts`
  - Central test configuration.
  - Sets base URL, browser projects, timeouts, reporting, and browser options.
  - Allows overriding the target site using environment variables.

- `fixtures/baseFixture.ts`
  - Defines shared fixtures for all tests.
  - Creates a reusable `HomePage` object to simplify test setup.

- `pages/`
  - Holds Page Object Model classes.
  - `HomePage.ts` contains Amazon home page behavior and search actions.
  - `SearchResultsPage.ts` contains search results verification and interactions.

- `tests/`
  - Contains test scripts using the shared fixtures and page objects.
  - Example: `searchProduct.spec.ts` opens Amazon, searches for a product, and verifies the results.

- `data/testData.ts`
  - Stores test inputs such as product search terms.
  - Keeps test data separate from test logic.

- `utils/helpers.ts`
  - Small helper functions reused by page objects.
  - Example: build a URL for search results.

## How it works

1. Playwright starts tests using `playwright.config.ts`.
2. The fixture creates browser pages and page objects.
3. Tests call page object methods to navigate and perform actions.
4. Assertions verify page state and search result behavior.
5. Reports are generated after test execution.

## Why this architecture

- Clear separation of concerns: page behavior is separate from test logic.
- Reusable code: page objects and fixtures reduce duplication.
- Easy maintenance: change selectors or page flows in one place.
- Better readability: tests are simpler and focused on behavior.
