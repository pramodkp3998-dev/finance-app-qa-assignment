const { test, expect } = require('@playwright/test');
const { AddTransactionPage } = require('./pages/AddTransactionPage');

const transactionForm = `
  <html>
    <body>
      <main>
        <h1>Add Transaction</h1>
        <label>Amount <input id="amount" aria-label="Amount" type="number" step="0.01"></label>
        <label>Description <input id="description" aria-label="Description"></label>
        <label>Category
          <select aria-label="Category"><option>Groceries</option><option>Salary</option></select>
        </label>
        <label>Type
          <select aria-label="Type"><option value="expense">Expense</option><option value="income">Income</option></select>
        </label>
        <button id="save" type="button">Save Transaction</button>
        <button id="cancel" type="button">Cancel</button>
        <p id="message" role="alert"></p>
        <table><tbody id="transactions"></tbody></table>
      </main>
      <script>
        document.getElementById('save').addEventListener('click', () => {
          const amount = document.getElementById('amount').value;
          const description = document.getElementById('description').value;
          const message = document.getElementById('message');
          if (!amount || Number(amount) <= 0) {
            message.textContent = 'Amount must be greater than zero';
            return;
          }
          if (!description.trim()) {
            message.textContent = 'Description is required';
            return;
          }
          message.textContent = 'Transaction added successfully';
          const row = document.createElement('tr');
          row.textContent = description + ' - ' + Number(amount).toFixed(2);
          document.getElementById('transactions').append(row);
        });
      </script>
    </body>
  </html>
`;

test.beforeEach(async ({ page }) => {
  await page.setContent(transactionForm);
});

test('adds a valid expense transaction', async ({ page }) => {
  const form = new AddTransactionPage(page);

  await form.fillTransaction({
    amount: '125.50',
    description: 'Grocery shopping',
    category: 'Groceries',
    type: 'expense'
  });
  await form.save();

  await expect(page.getByRole('alert')).toHaveText('Transaction added successfully');
  await expect(page.locator('#transactions')).toContainText('Grocery shopping - 125.50');
});

test('rejects a transaction with an empty amount', async ({ page }) => {
  const form = new AddTransactionPage(page);

  await form.fillTransaction({ amount: '', description: 'Missing amount' });
  await form.save();

  await expect(page.getByRole('alert')).toHaveText('Amount must be greater than zero');
  await expect(page.locator('#transactions')).not.toContainText('Missing amount');
});

test('rejects a transaction with a negative amount', async ({ page }) => {
  const form = new AddTransactionPage(page);

  await form.fillTransaction({ amount: '-25', description: 'Invalid expense' });
  await form.save();

  await expect(page.getByRole('alert')).toHaveText('Amount must be greater than zero');
  await expect(page.locator('#transactions')).not.toContainText('Invalid expense');
});

test('requires a description', async ({ page }) => {
  const form = new AddTransactionPage(page);

  await form.fillTransaction({ amount: '20', description: '' });
  await form.save();

  await expect(page.getByRole('alert')).toHaveText('Description is required');
});

test('cancels transaction entry without creating a row', async ({ page }) => {
  const form = new AddTransactionPage(page);

  await form.fillTransaction({ amount: '50', description: 'To be cancelled' });
  await form.cancel();

  await expect(page.locator('#transactions')).not.toContainText('To be cancelled');
});
