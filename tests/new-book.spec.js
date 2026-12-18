const { test, expect } = require('./fixtures');
const { NewBookPage } = require('../pages/NewBookPage');
const { BooksPage } = require('../pages/BooksPage');
const { mockCreateBookSuccess, mockCreateBookError, mockBooksList } = require('../mocks/books');

const data = { title: 'DDD', author: 'Eric Evans', year: 2003 };

test('Успешное создание → редирект на /books.html', async ({ page }) => {
  const newBookPage = new NewBookPage(page);
  const booksPage = new BooksPage(page);
  await mockCreateBookSuccess(page, { id: 3, ...data });
  await mockBooksList(page, []);
  await newBookPage.goto();

  await newBookPage.fill(data);
  await newBookPage.submitForm();
  await expect(page).toHaveURL(/\/books\.html$/);
  await expect(booksPage.empty).toBeVisible();
});

test('POST уходит с правильным телом, year — число', async ({ page }) => {
  const newBookPage = new NewBookPage(page);
  await mockCreateBookSuccess(page, { id: 3, ...data });
  await mockBooksList(page, []);
  await newBookPage.goto();

  await newBookPage.fill(data);
  const requestPromise = page.waitForRequest(request =>
    request.method() === 'POST' && new URL(request.url()).pathname === '/api/books'
  );
  await newBookPage.submitForm();
  const request = await requestPromise;

  const body = request.postDataJSON();
  expect(body).toEqual({ title: 'DDD', author: 'Eric Evans', year: 2003 });
  expect(typeof body.year).toBe('number');
  await expect(page).toHaveURL(/\/books\.html$/);
});

test('Необязательный год → POST отправляет null', async ({ page }) => {
  const newBookPage = new NewBookPage(page);
  await mockCreateBookSuccess(page, { id: 3, ...data, year: null });
  await mockBooksList(page, []);
  await newBookPage.goto();

  await newBookPage.fill({ title: data.title });
  await newBookPage.fill({ author: data.author });
  await expect(newBookPage.title).toHaveValue('DDD');
  const requestPromise = page.waitForRequest(request =>
    request.method() === 'POST' && new URL(request.url()).pathname === '/api/books'
  );
  await newBookPage.submitForm();
  const request = await requestPromise;

  expect(request.postDataJSON()).toEqual({ title: 'DDD', author: 'Eric Evans', year: null });
  await expect(page).toHaveURL(/\/books\.html$/);
});

test('400 → сообщение сервера, форма остаётся открытой', async ({ page }) => {
  const newBookPage = new NewBookPage(page);
  await mockCreateBookError(page, 400, 'Ошибка сохранения');
  await newBookPage.goto();

  await newBookPage.fill(data);
  await newBookPage.submitForm();
  await expect(newBookPage.error).toBeVisible();
  await expect(newBookPage.error).toHaveText('Ошибка сохранения');
  await expect(page).toHaveURL(/\/new-book\.html$/);
  await expect(newBookPage.title).toHaveValue('DDD');
});
