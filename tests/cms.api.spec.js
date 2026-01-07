import { test, expect } from '@playwright/test';

test('Validate Headless CMS API response', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/todos/1',
    {
      headers: {
        'Authorization': 'Bearer YOUR_API_TOKEN',
        'Accept': 'application/json'
      }
    }
  );

  // Status code validation
  expect(response.status()).toBe(200);

  // Parse JSON response
  const responseBody = await response.json();

  // Basic validations
  expect(responseBody).toBeDefined();
  expect(Array.isArray(responseBody.data));

  // Validate first content item
  console.log(JSON.stringify(responseBody, null, 2));

  const post = responseBody.data[0];
  expect(post).toHaveProperty('id');
  expect(post).toHaveProperty('title');
  expect(post).toHaveProperty('published_at');
});
