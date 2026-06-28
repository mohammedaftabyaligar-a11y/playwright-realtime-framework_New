import { test, expect } from '../../fixtures/test.fixture';

// API response schema validation sample.
test('API - Response Schema Validation', async ({ apiClient }) => {
  const response = await apiClient.get('/users/2');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toMatchObject({
    id: expect.any(Number),
    name: expect.any(String),
    username: expect.any(String),
    email: expect.any(String),
  });
});
