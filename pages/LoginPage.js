class LoginPage {
  constructor(page) {
    this.page = page;
    this.form = page.getByTestId('login-form');
    this.email = page.getByTestId('email-input');
    this.password = page.getByTestId('password-input');
    this.submit = page.getByTestId('login-btn');
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async fill({ email, password }) {
    if (email !== undefined) await this.email.fill(email);
    if (password !== undefined) await this.password.fill(password);
  }

  async submitForm() {
    await this.submit.click();
  }
}

module.exports = { LoginPage };
