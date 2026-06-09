import { test, expect } from '@playwright/test';

// Simple API validation test to show Playwright can test REST endpoints.
test('GET API Test - validate a public endpoint', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/2');

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('id', 2);
});
