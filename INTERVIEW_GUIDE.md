# Interview Guide: Amazon Playwright Automation Framework

This document explains the entire project in simple words. It covers how folders connect, how tests run, what each file does, and the key interview talking points.

## 1. Project Overview

This framework is built with Playwright and TypeScript. It automates Amazon search scenarios and includes a sample public API test.

The project demonstrates:

- UI automation using Page Object Model (POM)
- fixture-based setup for shared objects
- reusable test data and helpers
- browser configuration and reporting
- simple structure for easy extension

## 2. Folder Structure and Purpose

- `pages/`
  - Holds page object classes.
  - Each file represents a specific page or page section.
  - Example files: `HomePage.ts`, `SearchResultsPage.ts`, `ProductDetailsPage.ts`

- `tests/`
  - Holds test specifications.
  - Uses page objects and fixtures to write readable tests.
  - Example files: `searchProduct.spec.ts`, `productDetails.spec.ts`, `directSearch.spec.ts`, `apiTest.spec.ts`

- `fixtures/`
  - Holds shared Playwright fixture setup.
  - Builds a custom `test` object used by all tests.
  - Example file: `baseFixture.ts`

- `data/`
  - Contains reusable test input values.
  - Example file: `testData.ts`

- `utils/`
  - Contains helper functions for building URLs or formatting text.
  - Example file: `helpers.ts`

- `reports/`
  - Stores generated HTML reports from Playwright.

- Root files
  - `playwright.config.ts` — configuration for Playwright run settings.
  - `package.json` — dependencies and test scripts.
  - `tsconfig.json` — TypeScript compiler settings.
  - `INTERVIEW_GUIDE.md` — this document.

## 3. How the Project Starts and Connects

### Entry point

- The project starts when you run a Playwright test command such as `npm test`.
- Playwright locates files in `tests/` by default because of `playwright.config.ts`.

### Connection flow

1. A test file in `tests/` imports `test` from `fixtures/baseFixture.ts`.
2. `baseFixture.ts` extends Playwright's base `test` and adds a `homePage` fixture.
3. The `homePage` fixture constructs a `HomePage` object from `pages/HomePage.ts`.
4. The test calls methods on page objects to interact with the browser.
5. Additional page objects like `SearchResultsPage` and `ProductDetailsPage` are used as needed.
6. `data/testData.ts` provides values such as `searchTerm`.
7. `utils/helpers.ts` provides helper logic such as URL building.
8. `playwright.config.ts` defines how the browser runs, reports, and times out.

## 4. Key Files Explained

### `package.json`

- Defines project metadata and npm scripts.
- Important scripts:
  - `npm test` — run all tests.
  - `npm run test:headed` — run tests with visible browser windows.
  - `npm run test:debug` — run tests in debug mode.
  - `npm run show-report` — open the HTML report.
  - `npm run install:playwright` — install browser binaries.
- Lists packages used by the project.

### `playwright.config.ts`

- Sets test directory: `./tests`.
- Specifies timeouts and retry behavior.
- Enables parallel test execution.
- Defines the base URL for navigation.
- Configures headless mode, viewport size, and failure artifacts.
- Adds browser projects for Chromium and Firefox.

### `fixtures/baseFixture.ts`

- Imports Playwright's `test` helper.
- Defines a custom fixture type `MyFixtures` with `homePage`.
- Creates `homePage` once per test and passes it to the test body.
- Exports `expect` from Playwright for assertions.

### `pages/HomePage.ts`

- Encapsulates Amazon home page interactions.
- Stores locators for the search box and search button.
- Offers methods:
  - `navigate()` — go to the base URL.
  - `navigateToSearch(productName)` — directly open the search results URL.
  - `searchFor(productName)` — type and submit search via the UI.

### `pages/SearchResultsPage.ts`

- Encapsulates Amazon search results page interactions.
- Stores locators for search result items and first result title/link.
- Offers methods:
  - `getResultsCount()` — count visible search results.
  - `getFirstResultTitle()` — read the first result title.
  - `openFirstResult()` — click the first result and wait for page load.

### `pages/ProductDetailsPage.ts`

- Encapsulates product details page interactions.
- Stores locators for product title and Add to Cart button.
- Offers methods:
  - `getTitle()` — return the product title.
  - `hasAddToCartButton()` — verify the button is visible.

### `tests/searchProduct.spec.ts`

- A search validation test.
- Uses `HomePage` and `SearchResultsPage`.
- Verifies the result count is greater than zero.

### `tests/productDetails.spec.ts`

- A product detail flow test.
- Searches for a product, opens the first result, and verifies the product page.
- Uses `ProductDetailsPage` for detail page validation.

### `tests/directSearch.spec.ts`

- A direct URL search test.
- Uses `HomePage.navigateToSearch(...)` to open search results without typing.
- Verifies page URL, result count, and first result title.

### `tests/apiTest.spec.ts`

- A simple API test.
- Sends a GET request to a public endpoint.
- Verifies status code and response body.

### `data/testData.ts`

- Stores `productData.searchTerm`.
- Centralizes test data so it is easy to update.

### `utils/helpers.ts`

- Stores helper functions.
- `buildSearchUrl(searchTerm)` builds Amazon search URLs.
- `formatProductName(productName)` trims text and normalizes values.

## 5. New Features Added

### Product details flow

- Added `pages/ProductDetailsPage.ts`.
- Added `tests/productDetails.spec.ts`.
- This flow opens the first result and validates details page content.

### Direct search flow

- Added `tests/directSearch.spec.ts`.
- This flow opens search results directly using a constructed URL.

## 6. How the files are connected

- `tests/` files are the actual executable test logic.
- `fixtures/` provides shared setup, like a `homePage` object.
- `pages/` classes provide reusable browser interactions.
- `data/` files provide test values.
- `utils/` functions help build URLs and format strings.
- `playwright.config.ts` controls browser behavior and reporting.

## 7. Running and debugging

### Setup

```bash
npm install
npm run install:playwright
```

### Run tests

```bash
npm test
```

### Run one file

```bash
npx playwright test tests/searchProduct.spec.ts
```

### Run headed mode

```bash
npm run test:headed
```

### Run debug mode

```bash
npm run test:debug
```

### View test report

```bash
npm run show-report
```

## 8. Interview Q&A for this project

### What is the main purpose of this project?

It automates Amazon search testing with Playwright and shows how to build maintainable tests.

### Why use Page Object Model?

Because it keeps selectors and actions in one place and makes tests easier to read and update.

### What does `fixtures/baseFixture.ts` do?

It creates a shared `homePage` object and exports `test` so tests can use the same setup.

### What should you change if Amazon changes the page layout?

Update selectors inside `pages/` classes. The tests can remain unchanged.

### How do you make tests stable?

Wait for visible elements, avoid fixed waits, and keep selectors simple.

### Why is test data in `data/testData.ts`?

So test values are reusable and easy to change from one location.

### What is stored in `playwright.config.ts`?

Browser projects, base URL, timeouts, retry settings, and artifact capture rules.

### How do you verify a failed test?

Check the Playwright HTML report in `reports/html-report` and look at screenshots/videos saved on failure.

## 9. Best practices shown here

- Separate page behavior from test cases.
- Use fixtures to remove repeated setup code.
- Keep test data centralized.
- Use helpers for repeated logic.
- Write tests that are easy to understand.
- Keep selectors in page objects so tests do not break when locators change.
- Use configuration (`playwright.config.ts`) for environment and browser settings.
- Keep assertions concise and focused on one outcome per test.
- Use helper functions for reusable URL or text operations.

## 10. What an 8 LPA SDET should know

An 8 LPA SDET role expects you to understand both automation engineering and software quality practices.
This project gives you examples of the following skills:

- Automation framework design using Playwright and TypeScript.
- Page Object Model (POM) for maintainable test code.
- Fixture-based test setup and dependency injection.
- API testing with Playwright request/context support.
- Test data management and configuration-driven execution.
- Cross-browser testing with multiple Playwright projects.
- Reporting and failure artifact capture (screenshots, videos, traces).
- Debugging failed tests and using Playwright inspector.
- Writing clean and reusable TypeScript code.
- Working with npm scripts and project dependencies.
- Understanding the test execution flow from config to test.

## 11. How to explain this project in an interview

### Start with the business goal

- "This project automates Amazon search scenarios to validate the search and product detail flows."
- "It also includes a sample API validation to demonstrate backend automation capability."

### Describe the architecture

- "The framework uses the Page Object Model. Page classes are in `pages/`, tests are in `tests/`, and shared setup is in `fixtures/`."
- "`playwright.config.ts` configures browser projects, retries, timeouts, and reporting."

### Explain the test flow

- "A test imports `test` from `fixtures/baseFixture.ts`, which creates a reusable `homePage` object."
- "The test uses `HomePage` for navigation and search, then `SearchResultsPage` or `ProductDetailsPage` for validation."
- "Data is separated in `data/testData.ts`, so test values can be updated without changing test logic."

### Mention why it is maintainable

- "Locators and page actions live in one place, avoiding duplication."
- "Configuration is in Playwright config and test data is centralized."
- "Helpers are used for repeated string and URL logic."

### Mention quality practices

- "The framework uses page waits and avoids hardcoded sleep."
- "It captures failure artifacts only when needed, which keeps storage efficient."
- "It supports multiple browsers for better coverage."

## 12. Common 8 LPA SDET interview questions and sample answers

### Q: What is Page Object Model and why do you use it?

A: The Page Object Model is a design pattern where each page is represented by a class with locators and methods. It improves readability, reduces duplication, and makes maintenance simpler when page structure changes.

### Q: How does fixture-based setup help?

A: Fixtures allow shared objects to be created once and passed into each test. In this project `baseFixture.ts` creates a `homePage` object, so tests can use it directly without repeating setup code.

### Q: How would you make this framework more robust?

A: I would add environment support, data-driven tests, retry on flaky steps, custom reporting, logging, and possibly parallelization limits for stable CI execution.

### Q: How do you handle page changes or flaky selectors?

A: I would change locators only in page object classes and use stable selectors such as IDs or data attributes. If a selector is flaky, I would add additional waits or use a thinner selector strategy.

### Q: What is the value of API tests in this framework?

A: API tests validate backend behavior independently of the UI. This project shows a simple GET request test that proves the automation framework can cover both UI and API layers.

### Q: How do you debug a failed Playwright test?

A: I open the HTML report and inspect screenshots/videos. I also run the failing test in headed or debug mode to observe the page state and find the exact locator or timing issue.

## 13. What to mention for process and ownership

- "I designed this framework with a clean separation of concerns."
- "I used reusable components and made test data configurable."
- "I focused on stability by waiting for element visibility and using page object methods."
- "I would integrate this with CI/CD to run tests on every build."
- "I can extend the framework with user login, cart validation, checkout flow, and data-driven scenarios."

## 14. Practical notes for an 8 LPA interview

- Know why each folder exists and how files connect.
- Be ready to explain the test execution path from `npm test` to `page.goto()`.
- Show that you understand Playwright config options such as `headless`, `viewport`, `screenshot`, `video`, and `trace`.
- Be able to explain POM, fixtures, test data, and helper utilities clearly.
- Mention cross-browser testing and how it improves confidence.
- Talk about how you would handle failure analysis and debugging.

## 15. Summary

This project is a good example to discuss for an 8 LPA SDET role because it covers:

- automation architecture,
- test design,
- maintainability,
- configuration,
- debugging,
- API plus UI coverage.

Use this guide to explain the code, design decisions, and how you would extend the framework for production use.
