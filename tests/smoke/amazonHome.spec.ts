import { test, expect } from '../../fixtures/baseFixture';
import { productData } from '../../data/testData';

test('Smoke Test - Amazon Home Page', async ({ homePage, page }) => {
  await homePage.navigate();

  const isSearchVisible = await homePage.isSearchBoxVisible();
  expect(isSearchVisible).toBe(true);

  const placeholder = await homePage.getSearchBoxPlaceholder();
  expect(placeholder.toLowerCase()).toContain('search');

  await homePage.searchFor(productData.searchTerm);
  await expect(page).toHaveURL(/s\?/);
});
