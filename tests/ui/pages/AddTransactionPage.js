class AddTransactionPage {
  constructor(page) {
    this.page = page;
    this.amount = page.getByLabel('Amount');
    this.description = page.getByLabel('Description');
    this.category = page.getByLabel('Category');
    this.type = page.getByLabel('Type');
    this.saveButton = page.getByRole('button', { name: 'Save Transaction' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async open() {
    await this.page.goto('/');
    await this.page.waitForTimeout(5000);
  }

  async fillTransaction({ amount, description, category = 'Groceries', type = 'expense' }) {
    await this.amount.fill(amount == null ? '' : String(amount));
    await this.page.waitForTimeout(2000);
    await this.description.fill(description == null ? '' : String(description));
    await this.page.waitForTimeout(2000);
    await this.category.selectOption(category);
    await this.type.selectOption(type);
  }

  async save() {
    await this.saveButton.click();
    await this.page.waitForTimeout(2000);
  }

  async cancel() {
    await this.cancelButton.click();
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { AddTransactionPage };
