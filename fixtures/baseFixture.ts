import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

// This file defines shared fixtures that are available inside all test files.
// Tests import `test` from here so the same `homePage` object is reused.
type MyFixtures = {
  homePage: HomePage;
};

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    // Create the HomePage object once and reuse it in every test.
    await use(new HomePage(page));
  },
});

export const expect = test.expect;