import { test, expect } from '../fixtures/baseFixture';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { productData } from '../data/testData';

test('Directly open a search results URL and validate the first result', async ({ homePage, page }) => {
  // Use the helper-driven search URL path instead of typing in the search box.
  await homePage.navigateToSearch(productData.searchTerm);

  await expect(page).toHaveURL(/s\?/);

  const searchResultsPage = new SearchResultsPage(page);
  const resultCount = await searchResultsPage.getResultsCount();
  expect(resultCount).toBeGreaterThan(0);

  const firstTitle = await searchResultsPage.getFirstResultTitle();
  expect(firstTitle.toLowerCase()).toContain(productData.searchTerm.toLowerCase());
});
