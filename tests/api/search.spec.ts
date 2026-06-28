import { test, expect } from '../../fixtures/test.fixture';

// API search-style validation using query string filtering.
test('API - Search Products', async ({ apiClient }) => {
  const response = await apiClient.get('/posts?userId=1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0]).toHaveProperty('userId', 1);
});
