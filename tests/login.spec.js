const { test, expect } = require('./fixtures');
const { LoginPage } = require('../pages/LoginPage');
const { BooksPage } = require('../pages/BooksPage');
const { mockLoginSuccess, mockLoginError, mockLoginNetworkError } = require('../mocks/login');
const { mockBooksList } = require('../mocks/books');

const credentials = { email: 'student@test.com', password: 'secret' };

test('Успешный вход → список книг, токен сохранён', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const booksPage = new BooksPage(page);
  const response = { token: 'test-token', user: { id: 1, name: 'Student' } };
  await mockLoginSuccess(page, response);
  await mockBooksList(page, []);
  await loginPage.goto();

  await loginPage.fill(credentials);
  await loginPage.submitForm();
  await expect(page).toHaveURL(/\/books\.html$/);
  await expect(booksPage.empty).toBeVisible();
  const stored = await page.evaluate(() => ({
    token: localStorage.getItem('token'),
    user: JSON.parse(localStorage.getItem('user'))
  }));
  expect(stored).toEqual(response);
});

test('401 → сообщение о неверном email или пароле', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await mockLoginError(page, 401);
  await loginPage.goto();

  await loginPage.fill({ ...credentials, password: 'wrong-password' });
  await loginPage.submitForm();
  await expect(loginPage.error).toBeVisible();
  await expect(loginPage.error).toHaveText('Неверный email или пароль');
  await expect(page).toHaveURL(/\/login\.html$/);
  expect(await page.evaluate(() => localStorage.getItem('token'))).toBeNull();
});

test('Ошибка сети → сообщение об ошибке', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await mockLoginNetworkError(page);
  await loginPage.goto();

  await loginPage.fill(credentials);
  await loginPage.submitForm();
  await expect(loginPage.error).toBeVisible();
  await expect(loginPage.error).toHaveText('Ошибка сети');
  await expect(page).toHaveURL(/\/login\.html$/);
});
