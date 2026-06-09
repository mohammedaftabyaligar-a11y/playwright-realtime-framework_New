import { test, expect } from '../fixtures/baseFixture';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { productData } from '../data/testData';

// This test uses the Page Object Model for readability.
test('Search product on Amazon and verify search results', async ({ homePage, page }) => {
  // Open the Amazon home page.
  await homePage.navigate();

  // Search for a product from test data.
  await homePage.searchFor(productData.searchTerm);

  // Confirm the page is now showing search results.
  await expect(page).toHaveURL(/s\?/);

  const searchResultsPage = new SearchResultsPage(page);

  // Verify at least one product appears in search results.
  const count = await searchResultsPage.getResultsCount();
  expect(count).toBeGreaterThan(0);
});
