import { test, expect, APIRequestContext } from '@playwright/test';

test.describe('GET Request Demo', () => {
  test('Get users', async ({ request }: { request: APIRequestContext }) => {
    // Send a GET request to the users endpoint
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    // Validate the response status code
    expect(response.status()).toBe(200);
  });

  test('Get user by id query parameter', async ({ request }: { request: APIRequestContext }) => {
    // Send a GET request with id as a query parameter
    const response = await request.get('https://jsonplaceholder.typicode.com/users', {
      params: { id: 1 },
    });

    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(users.length).toBeGreaterThan(0);

    for (const user of users) {
      expect(user.id).toBe(1);
    }
  });
});
