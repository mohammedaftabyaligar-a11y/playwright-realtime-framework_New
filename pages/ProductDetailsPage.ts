import { Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.locator('#productTitle');
    this.addToCartButton = page.locator('#add-to-cart-button');
  }

  async getTitle(): Promise<string> {
    await this.productTitle.waitFor({ state: 'visible' });
    return this.productTitle.innerText();
  }

  async hasAddToCartButton(): Promise<boolean> {
    return this.addToCartButton.isVisible();
  }
}
