# Amazon Playwright Framework - Complete Project Guide

## 🎯 What is This Project?

This is an **end-to-end test automation framework** built with **Playwright** and **TypeScript** for testing the Amazon website. It's a beginner-friendly project that demonstrates best practices in test automation.

**In simple terms:** Imagine a robot that visits Amazon, searches for products, checks if results appear, and verifies everything works correctly. This framework automates that robot.

---

## 🏗️ Project Architecture - Why It's Organized This Way

### **1. Page Object Model (POM) Pattern**

Instead of writing selectors (like CSS/XPath) directly in tests, we create **Page Classes** that encapsulate:

- All the locators (selectors) on a page
- Methods to interact with that page

**Why?**

- If Amazon changes a button's location, you update ONE file instead of 20 tests
- Tests are more readable: `homePage.searchFor('laptop')` vs `page.locator('#xyz').click()`
- Reusable across multiple tests

### **2. Project Structure Explained**

```
📁 pages/                    → Page Objects (UI element interactions)
  ├── HomePage.ts           → Amazon home page selectors & methods
  ├── ProductDetailsPage.ts → Product details page
  └── SearchResultsPage.ts  → Search results page

📁 tests/                    → Test cases (what to test)
  ├── searchProduct.spec.ts        → Search functionality
  ├── productDetails.spec.ts       → Product details
  ├── apiTest.spec.ts              → API validations
  └── regression/                  → Group of comprehensive tests

📁 fixtures/                 → Test setup (prepare test environment)
  └── baseFixture.ts        → Reusable test configurations

📁 data/                     → Test data (what to test with)
  └── testData.ts           → Sample search terms, product data

📁 utils/                    → Helper functions
  └── helpers.ts            → URL building, formatting functions

📁 reports/                  → Test results
  └── html-report/          → Visual test execution report

📄 playwright.config.ts      → Framework configuration
  └── Defines browsers, timeout, retry logic, reporting
```

---

## 🔍 Key Components Explained

### **1. Playwright Configuration** (`playwright.config.ts`)

- **baseURL:** Points to Amazon (can be changed via `.env`)
- **Browsers:** Tests run on Chrome, Firefox, Safari
- **Retries:** Failed tests retry automatically (CI mode: 2 times, local: 1 time)
- **Parallel Execution:** Tests run simultaneously to save time
- **Reporting:** HTML reports with screenshots/videos on failure
- **Timeouts:** 60 seconds max per test, 10 seconds per action

### **2. Page Objects - HomePage Example**

```typescript
class HomePage {
  searchBox: Locator; // The search input field locator
  searchButton: Locator; // The search button locator

  // Methods to interact with the page
  async navigate(); // Go to Amazon home
  async searchFor(product); // Fill search box and click search
}
```

### **3. Test Fixtures** (`baseFixture.ts`)

- Provides a `homePage` object to every test automatically
- Similar to "test setup" - it prepares the test environment
- Reuses the same Page Object across tests

### **4. Tests - What Gets Tested**

```typescript
// Example test flow
1. Navigate to Amazon home page
2. Search for a product (e.g., "laptop")
3. Verify search results page loaded
4. Verify at least 1 product appears
5. Assert the test passed ✅
```

---

## 🚀 How Tests Run - Step by Step

### **Command Breakdown**

| Command               | What it does                                       |
| --------------------- | -------------------------------------------------- |
| `npm test`            | Run all tests in headless mode (no browser window) |
| `npm run test:headed` | Run tests with visible browser window              |
| `npm run test:debug`  | Run tests in debug mode (step-by-step)             |
| `npm run show-report` | Open HTML report of latest test run                |

### **Test Execution Flow**

```
1. Start Playwright (initialize browser)
   ↓
2. Load test file (e.g., searchProduct.spec.ts)
   ↓
3. Setup fixtures (create HomePage instance)
   ↓
4. Run test steps:
   - Navigate to Amazon
   - Search for "laptop"
   - Verify results
   ↓
5. Check assertions (did it pass?)
   ↓
6. Capture screenshots/videos if failed
   ↓
7. Generate HTML report
   ↓
8. Exit
```

---

## 📊 Test Types in This Framework

### **1. UI Tests** (most common)

- Test the user interface and interactions
- Examples: Search, click buttons, verify text
- Files: `searchProduct.spec.ts`, `productDetails.spec.ts`

### **2. API Tests**

- Test backend APIs directly
- Verify server responses without UI
- File: `apiTest.spec.ts`

### **3. Regression Tests**

- Run comprehensive test suite
- Ensure new changes don't break old functionality
- Folder: `tests/regression/`

---

## 🔄 Test Data Management

**File:** `data/testData.ts`

Instead of hardcoding test values in test files, we store them separately:

```typescript
const productData = {
  searchTerm: "laptop",
  productName: "Dell Laptop",
  price: "$500",
};
```

**Why?** Easy to update test data without touching test code.

---

## 🛠️ Helper Functions (`utils/helpers.ts`)

Small reusable functions to avoid repetition:

```typescript
buildSearchUrl(searchTerm); // Builds Amazon search URL
formatProductName(name); // Cleans up product names
```

---

## 📝 How It Works - A Complete Example

### **Test: Search for Laptop on Amazon**

```typescript
test("Search product on Amazon and verify results", async ({
  homePage,
  page,
}) => {
  // Step 1: Go to Amazon home
  await homePage.navigate();

  // Step 2: Search for "laptop"
  await homePage.searchFor("laptop");

  // Step 3: Verify we're on search results page
  await expect(page).toHaveURL(/s\?/);

  // Step 4: Verify at least 1 product is in results
  const searchResultsPage = new SearchResultsPage(page);
  const count = await searchResultsPage.getResultsCount();
  expect(count).toBeGreaterThan(0);
});
```

**What happens behind the scenes:**

1. Browser opens (invisible)
2. Navigates to Amazon
3. Page loads
4. Fills search box with "laptop"
5. Clicks search button
6. Waits for results page
7. Counts products found
8. Verifies count > 0
9. Test passes ✅

---

## 🔧 Configuration Files Explained

### **package.json**

- Lists all npm packages (Playwright, TypeScript, etc.)
- Defines npm commands (`npm test`, etc.)
- Version numbers for each dependency

### **playwright.config.ts**

- How tests should run (retries, timeout, parallel)
- Which browsers to test on
- Where to save reports
- Base URL for tests

### **tsconfig.json**

- TypeScript compiler settings
- Tells TypeScript how to compile TS → JS

---

## 💡 Interview Talking Points

### **When Asked: "Explain Your Test Framework"**

**Answer Template:**

> "This is a Playwright automation framework using TypeScript. We use the Page Object Model pattern where each web page has a corresponding class that contains all locators and methods for interacting with that page. This makes tests maintainable - if the UI changes, we update one Page Object instead of multiple tests. We test the Amazon website covering search functionality, product details, and APIs. Tests run in parallel across multiple browsers (Chrome, Firefox, Safari) and automatically retry on failure. Failed tests generate HTML reports with screenshots and videos for debugging."

### **When Asked: "Why Page Object Model?"**

**Answer:**

> "The POM pattern separates test logic from UI details. Instead of writing `page.locator('#xyz').click()` in multiple tests, we have `homePage.searchFor('laptop')`. This provides three benefits:
>
> 1. **Maintenance**: Update one file if UI changes
> 2. **Readability**: Tests read like business scenarios, not technical details
> 3. **Reusability**: Share page methods across multiple tests"

### **When Asked: "How Do You Handle Test Data?"**

**Answer:**

> "We store test data separately in `data/testData.ts`. This way, if we need to test with different products or values, we update the data file rather than modifying test code. It's cleaner and more scalable."

### **When Asked: "How Do You Structure Tests?"**

**Answer:**

> "We organize tests by functionality:
>
> - **UI tests** for user interactions
> - **API tests** for backend validation
> - **Regression tests** to ensure nothing breaks
>   Each test follows the Arrange-Act-Assert pattern:
>
> 1. Arrange: Set up test data
> 2. Act: Perform actions (search, click)
> 3. Assert: Verify results"

### **When Asked: "How Do You Debug Failing Tests?"**

**Answer:**

> "Playwright captures screenshots and videos automatically when tests fail. We also:
>
> 1. Run tests in headed mode to see the browser
> 2. Use debug mode to step through code
> 3. Check HTML reports for detailed failure info
> 4. Enable trace for full action logs"

### **When Asked: "How Does This Integrate with Jenkins?"**

**Answer:**

> "The framework can be integrated into CI/CD pipelines like Jenkins. We configure a Jenkins job to:
>
> 1. Pull the latest code
> 2. Install dependencies (`npm install`)
> 3. Run tests (`npm test`)
> 4. Publish HTML reports
> 5. Notify team if tests fail
>    The framework automatically retries failed tests and generates reports Jenkins can display."

---

## 🎓 Key Concepts You Should Know

| Term            | Meaning                                          |
| --------------- | ------------------------------------------------ |
| **Locator**     | CSS/XPath selector to find an element on page    |
| **Fixture**     | Test setup/teardown code (prepare environment)   |
| **Page Object** | Class representing a web page with methods       |
| **Assertion**   | Check if something is true (test passes if true) |
| **Headless**    | Browser runs invisible (no window)               |
| **Parallel**    | Tests run simultaneously to save time            |
| **Flaky Test**  | Test that passes/fails unpredictably             |
| **Trace**       | Recording of all actions Playwright took         |

---

## 🚦 Common Questions & Answers

### **Q: What if a test fails?**

**A:** Playwright:

- Takes a screenshot automatically
- Records a video of what happened
- Saves a trace file
- Generates an HTML report
- You can review these artifacts to debug

### **Q: Can I run a single test?**

**A:** Yes! Use: `npx playwright test tests/searchProduct.spec.ts`

### **Q: How long does a test run take?**

**A:** Depends on complexity and network, typically 10-30 seconds per test. With parallel execution on multiple tests, total time is significantly reduced.

### **Q: What happens if Amazon blocks automated access?**

**A:** This is a beginner framework for learning. Production frameworks would:

- Use authentication tokens
- Respect rate limiting
- Handle captchas
- Use proxy servers if needed

### **Q: How do you maintain tests as the app changes?**

**A:** That's the beauty of POM - if Amazon changes a selector:

1. Update the locator in the Page Object
2. All tests using that page automatically work again
3. No need to touch individual tests

---

## 📈 Next Steps to Improve Framework

1. **Add More Pages** - Create ProductDetailsPage, CartPage, etc.
2. **Add More Tests** - Cover more user scenarios
3. **Improve Reporting** - Custom report formats
4. **Add Performance Tests** - Measure page load times
5. **Add Visual Testing** - Compare screenshots for UI changes
6. **CI/CD Integration** - Connect to Jenkins/GitHub Actions
7. **Database Testing** - Verify data persistence
8. **Load Testing** - Test with multiple concurrent users

---

## 🎯 Quick Reference - Test Running

```bash
# Install Playwright browsers
npm run install:playwright

# Run all tests silently
npm test

# Run tests with browser visible
npm run test:headed

# Debug tests step-by-step
npm run test:debug

# View HTML report
npm run show-report

# Run specific test file
npx playwright test tests/searchProduct.spec.ts

# Run tests matching a pattern
npx playwright test -g "Search"

# Run tests on specific browser
npx playwright test --project=firefox
```

---

## Summary

This Playwright framework automates testing of the Amazon website using:

- ✅ **Page Object Model** - Clean, maintainable test structure
- ✅ **TypeScript** - Type safety and better IDE support
- ✅ **Fixtures** - Reusable test setup
- ✅ **Parallel Execution** - Fast test runs
- ✅ **Rich Reporting** - Screenshots, videos, traces on failure
- ✅ **Multiple Browsers** - Cross-browser testing

**Bottom line:** It's production-grade test automation that's also beginner-friendly and follows industry best practices.

---

## 🧭 Annotated Code Walkthrough (with code)

Below are short, directly related code snippets from this repo plus a brief explanation of how they connect when a test runs.

- Home page object (`pages/HomePage.ts`) — encapsulates locators and actions:

```typescript
import { Locator, Page } from "@playwright/test";
import { buildSearchUrl } from "../utils/helpers";

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator("#twotabsearchtextbox");
    this.searchButton = page.locator("#nav-search-submit-button");
  }

  async navigate() {
    await this.page.goto("/");
  }

  async navigateToSearch(productName: string) {
    const url = buildSearchUrl(productName);
    await this.page.goto(url);
  }

  async searchFor(productName: string) {
    await this.searchBox.fill(productName);
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: "domcontentloaded" }),
      this.searchButton.click(),
    ]);
  }
}
```

Link: [pages/HomePage.ts](pages/HomePage.ts#L1-L40)

- Test fixture (`fixtures/baseFixture.ts`) — provides `homePage` to every test:

```typescript
import { test as base } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

type MyFixtures = { homePage: HomePage };

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export const expect = test.expect;
```

Link: [fixtures/baseFixture.ts](fixtures/baseFixture.ts#L1-L30)

- Example test (`tests/searchProduct.spec.ts`) — uses the fixture and page objects:

```typescript
import { test, expect } from "../fixtures/baseFixture";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { productData } from "../data/testData";

test("Search product on Amazon and verify search results", async ({
  homePage,
  page,
}) => {
  await homePage.navigate();
  await homePage.searchFor(productData.searchTerm);
  await expect(page).toHaveURL(/s\?/);
  const searchResultsPage = new SearchResultsPage(page);
  const count = await searchResultsPage.getResultsCount();
  expect(count).toBeGreaterThan(0);
});
```

Link: [tests/searchProduct.spec.ts](tests/searchProduct.spec.ts#L1-L40)

- Helper (`utils/helpers.ts`) — builds search URLs used by page objects:

```typescript
export function buildSearchUrl(searchTerm: string): string {
  return `/s?k=${encodeURIComponent(searchTerm)}`;
}

export function formatProductName(productName: string): string {
  return productName.trim();
}
```

Link: [utils/helpers.ts](utils/helpers.ts#L1-L40)

- Config snippet (`playwright.config.ts`) — controls base URL, timeouts, and reporting:

```typescript
import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();
const baseURL = process.env.BASE_URL || "https://www.amazon.com";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  use: { baseURL, headless: true, actionTimeout: 10_000 },
  reporter: [["list"], ["html", { outputFolder: "reports/html-report" }]],
});
```

Link: [playwright.config.ts](playwright.config.ts#L1-L80)

### Execution mapping (what runs, in order)

1. Playwright reads `playwright.config.ts` to get `baseURL`, timeouts, and reporters.
2. Playwright loads the test file (e.g., `tests/searchProduct.spec.ts`).
3. Fixtures in `fixtures/baseFixture.ts` create a `HomePage` instance and pass it into the test.
4. Test calls `homePage.navigate()` → `HomePage.navigate()` uses `page.goto('/')` which resolves to the `baseURL`.
5. Test calls `homePage.searchFor(...)` → `HomePage.searchFor()` fills the input and clicks the button, waiting for navigation.
6. After navigation, assertions run (e.g., `expect(page).toHaveURL(/s\?/)`).
7. If a test fails, Playwright captures screenshots, video, and trace; the HTML reporter is written to `reports/html-report/`.

---

If you want, I can also add inline line-numbered examples or annotate a single test file with comments directly in the repo. Which file should I annotate next?
