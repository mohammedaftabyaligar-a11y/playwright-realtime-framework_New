import { test, expect } from '../../fixtures/test.fixture';

// Dedicated status code validation sample.
test('API - Status Code Validation', async ({ apiClient }) => {
  const response = await apiClient.get('/status/418');
  expect(response.status()).toBe(418);
});
