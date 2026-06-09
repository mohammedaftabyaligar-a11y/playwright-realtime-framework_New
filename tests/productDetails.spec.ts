import { test, expect } from '../fixtures/baseFixture';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { productData } from '../data/testData';
import { formatProductName } from '../utils/helpers';

test('Search product and open the first result details page', async ({ homePage, page }) => {
  // Start from the Amazon home page and perform a search.
  await homePage.navigate();
  await homePage.searchFor(productData.searchTerm);

  await expect(page).toHaveURL(/s\?/);

  const searchResultsPage = new SearchResultsPage(page);
  await searchResultsPage.openFirstResult();

  const productDetailsPage = new ProductDetailsPage(page);
  const title = await productDetailsPage.getTitle();

  // Compare normalized product text to avoid failing on capitalization differences.
  expect(title.toLowerCase()).toContain(formatProductName(productData.searchTerm).toLowerCase());
  expect(await productDetailsPage.hasAddToCartButton()).toBe(true);
});
