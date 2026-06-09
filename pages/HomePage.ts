import { Locator, Page } from '@playwright/test';
import { buildSearchUrl } from '../utils/helpers';

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // The search input box on Amazon.
    this.searchBox = page.locator('#twotabsearchtextbox');

    // The button to submit the search query.
    this.searchButton = page.locator('#nav-search-submit-button');
  }

  // Navigate to the base URL from Playwright config.
  async navigate() {
    await this.page.goto('/');
  }

  // Navigate directly to Amazon search results using a query string.
  async navigateToSearch(productName: string) {
    const url = buildSearchUrl(productName);
    await this.page.goto(url);
  }

  // Search for a product using the main search box and wait for navigation.
  async searchFor(productName: string) {
    await this.searchBox.fill(productName);
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.searchButton.click(),
    ]);
  }
}