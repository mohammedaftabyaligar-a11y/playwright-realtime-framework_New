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

  async getResultsCount(): Promise<number> {
    await this.searchResults.first().waitFor({ state: 'visible', timeout: 15_000 });
    return this.searchResults.count();
  }

  async getFirstResultTitle(): Promise<string> {
    await this.firstResultTitle.waitFor({ state: 'visible', timeout: 15_000 });
    return this.firstResultTitle.innerText();
  }

  async hasResults(): Promise<boolean> {
    return this.searchResults.first().isVisible();
  }

  async openFirstResult(): Promise<void> {
    await this.firstResultLink.waitFor({ state: 'visible', timeout: 15_000 });
    await this.firstResultLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}