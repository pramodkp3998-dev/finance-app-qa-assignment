const validTransaction = {
  amount: 125.5,
  description: 'Grocery shopping',
  category: 'Groceries',
  type: 'expense'
};

const invalidTransactions = {
  emptyAmount: { amount: '', description: 'Missing amount' },
  zeroAmount: { amount: 0, description: 'Zero amount' },
  negativeAmount: { amount: -25, description: 'Negative amount' },
  missingDescription: { amount: 50, description: '' }
};

module.exports = { validTransaction, invalidTransactions };
