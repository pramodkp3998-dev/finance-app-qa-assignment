const http = require('http');
const { test, expect } = require('@playwright/test');
const apiConfig = require('../../config/api.config');

let server;
let baseURL;
let transactions = [];

function sendJson(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

test.beforeAll(async () => {
  server = http.createServer((request, response) => {
    if (request.url === '/transactions' && request.method === 'POST') {
      let data = '';
      request.on('data', chunk => { data += chunk; });
      request.on('end', () => {
        const transaction = JSON.parse(data);
        if (!transaction.amount || transaction.amount <= 0) {
          sendJson(response, 400, { error: 'Amount must be greater than zero' });
          return;
        }
        if (!transaction.description) {
          sendJson(response, 400, { error: 'Description is required' });
          return;
        }
        const created = { id: transactions.length + 1, ...transaction };
        transactions.push(created);
        sendJson(response, 201, created);
      });
      return;
    }

    if (request.url === '/transactions' && request.method === 'GET') {
      sendJson(response, 200, transactions);
      return;
    }

    sendJson(response, 404, { error: 'Not found' });
  });

  await new Promise(resolve => server.listen(4174, '127.0.0.1', resolve));
  baseURL = apiConfig.baseURL;
});

test.beforeEach(async () => {
  transactions = [];
});

test.afterAll(async () => {
  await new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
});

test('creates a valid transaction', async ({ request }) => {
  const response = await request.post(`${baseURL}/transactions`, {
    headers: apiConfig.headers,
    data: {
      amount: 125.5,
      description: 'Grocery shopping',
      category: 'Groceries',
      type: 'expense'
    }
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toMatchObject({
    id: 1,
    amount: 125.5,
    description: 'Grocery shopping',
    category: 'Groceries',
    type: 'expense'
  });
});

test('rejects a zero amount', async ({ request }) => {
  const response = await request.post(`${baseURL}/transactions`, {
    headers: apiConfig.headers,
    data: { amount: 0, description: 'Invalid transaction' }
  });

  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({ error: 'Amount must be greater than zero' });
});

test('rejects a missing description', async ({ request }) => {
  const response = await request.post(`${baseURL}/transactions`, {
    headers: apiConfig.headers,
    data: { amount: 50, description: '' }
  });

  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({ error: 'Description is required' });
});

test('returns the created transaction in the collection', async ({ request }) => {
  await request.post(`${baseURL}/transactions`, {
    headers: apiConfig.headers,
    data: { amount: 3000, description: 'Salary', type: 'income' }
  });

  const response = await request.get(`${baseURL}/transactions`);
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual([
    expect.objectContaining({ id: 1, amount: 3000, description: 'Salary' })
  ]);
});
