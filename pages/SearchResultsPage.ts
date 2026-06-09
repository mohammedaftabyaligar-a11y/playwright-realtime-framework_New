import { Locator, Page } from '@playwright/test';

export class SearchResultsPage {

  readonly page: Page;

  readonly searchResults: Locator;
  readonly firstResultLink: Locator;
  readonly firstResultTitle: Locator;

  constructor(page: Page) {

    this.page = page;

    this.searchResults = page.locator('[data-component-type="s-search-result"]');
    this.firstResultLink = this.searchResults.first().locator('h2 a');
    this.firstResultTitle = this.searchResults.first().locator('h2 a span');
  }

  // Wait for the first search result and return the total count.
  async getResultsCount(): Promise<number> {
    await this.searchResults.first().waitFor({ state: 'visible' });
    return this.searchResults.count();
  }

  // Get the title text from the first search result.
  async getFirstResultTitle(): Promise<string> {
    await this.firstResultTitle.waitFor({ state: 'visible' });
    return this.firstResultTitle.innerText();
  }

  async openFirstResult(): Promise<void> {
    await this.firstResultLink.waitFor({ state: 'visible' });
    await this.firstResultLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}