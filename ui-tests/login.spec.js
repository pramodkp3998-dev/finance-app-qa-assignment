const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');

test.describe('OrangeHRM Login', () => {
  test('TC-LOGIN-001: logs in with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('Admin', 'admin123');

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('TC-LOGIN-005: rejects an invalid password', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('Admin', 'wrongPassword');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-LOGIN-003: requires a username', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.password.fill('admin123');
    await login.loginButton.click();

    const usernameField = page.locator('.oxd-input-group').filter({ hasText: 'Username' });
    await expect(usernameField.getByText('Required')).toBeVisible();
  });
});
