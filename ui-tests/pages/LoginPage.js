class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });
    await this.page.waitForTimeout(5000);
  }

  async login(username, password) {
    await this.username.waitFor({ state: 'visible' });
    await this.password.waitFor({ state: 'visible' });
    await this.username.fill(username);
    await this.page.waitForTimeout(2000);
    await this.password.fill(password);
    await this.page.waitForTimeout(2000);
    await this.loginButton.waitFor({ state: 'visible' });
    await this.loginButton.click();
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { LoginPage };
