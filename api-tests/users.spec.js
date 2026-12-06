const { test, expect } = require('@playwright/test');
const apiConfig = require('../config/reqres.config');

test.describe('Reqres API smoke tests', () => {
  test('successful request returns a user with key fields', async ({ request }) => {
    const response = await request.get(`${apiConfig.baseURL}/users/2`, {
      headers: apiConfig.headers
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data).toMatchObject({
      id: 2,
      email: expect.any(String),
      first_name: expect.any(String),
      last_name: expect.any(String)
    });
    await new Promise(resolve => setTimeout(resolve, 5000));
  });

  test('missing login password returns a 400 response', async ({ request }) => {
    const response = await request.post(`${apiConfig.baseURL}/login`, {
      headers: apiConfig.headers,
      data: { email: 'peter@klaven' }
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body).toHaveProperty('error');
    await new Promise(resolve => setTimeout(resolve, 5000));
  });

  test('unknown user ID returns a 404 response', async ({ request }) => {
    const response = await request.get(`${apiConfig.baseURL}/users/99999`, {
      headers: apiConfig.headers
    });

    expect(response.status()).toBe(404);
    await new Promise(resolve => setTimeout(resolve, 5000));
  });
});
