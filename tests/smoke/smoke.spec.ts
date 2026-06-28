import { test, expect } from '../../fixtures/baseFixture';
import { productData } from '../../data/testData';

test('smoke: landing page loads and search is available', async ({ homePage, page }) => {
  await homePage.navigate();

  const searchVisible = await homePage.isSearchBoxVisible();
  expect(searchVisible).toBe(true);

  const placeholder = await homePage.getSearchBoxPlaceholder();
  expect(placeholder.toLowerCase()).toContain('search');

  await homePage.searchFor(productData.searchTerm);
  await expect(page).toHaveURL(/s\?/);
});
