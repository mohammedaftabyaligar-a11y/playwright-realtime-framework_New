import { test, expect } from '../../fixtures/test.fixture';

// Dedicated API auth validation sample for the screenshot story.
test('API - Auth Validation', async ({ apiClient }) => {
  const response = await apiClient.get('/bearer', {
    headers: { Authorization: 'Bearer sample-token' },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('authenticated', true);
});
