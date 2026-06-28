import { Locator, Page } from '@playwright/test';
import { buildSearchUrl } from '../utils/helpers';

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('#twotabsearchtextbox');
    this.searchButton = page.locator('#nav-search-submit-button');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async navigateToSearch(productName: string) {
    const url = buildSearchUrl(productName);
    await this.page.goto(url);
  }

  async searchFor(productName: string) {
    await this.searchBox.fill(productName);
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.searchButton.click(),
    ]);
  }

  async isSearchBoxVisible(): Promise<boolean> {
    await this.searchBox.waitFor({ state: 'visible', timeout: 10_000 });
    return this.searchBox.isVisible();
  }

  async getSearchBoxPlaceholder(): Promise<string> {
    await this.searchBox.waitFor({ state: 'visible', timeout: 10_000 });
    return (await this.searchBox.getAttribute('placeholder')) || '';
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }
}