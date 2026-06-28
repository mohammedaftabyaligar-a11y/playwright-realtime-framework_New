import { test, expect } from '../../fixtures/test.fixture';

test.describe('API Testing - Endpoint Validation', () => {
  test('API - Get Products', async ({ apiClient }) => {
    const response = await apiClient.get('/posts');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
  });

  test('API - Product Details', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/1');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
  });

  test('API - Search Products', async ({ apiClient }) => {
    const response = await apiClient.get('/posts?userId=1');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body[0]).toHaveProperty('userId', 1);
  });

  test('API - Status Code Validation', async ({ apiClient }) => {
    const response = await apiClient.get('/invalid-endpoint');
    expect(response.status()).toBe(404);
  });

  test('API - Response Schema Validation', async ({ apiClient }) => {
    const response = await apiClient.get('/users/2');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      id: 2,
      username: expect.any(String),
      email: expect.any(String),
    });
  });

  test('API - Error Handling', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/invalid');
    expect(response.status()).toBe(404);
  });

  test('API - Auth Validation', async ({ request }) => {
    const response = await request.get('https://httpbin.org/bearer', {
      headers: { Authorization: 'Bearer example-token' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('authenticated', true);
  });
});
