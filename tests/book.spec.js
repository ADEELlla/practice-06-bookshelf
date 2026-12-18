const { test, expect } = require('./fixtures');
const { BookPage } = require('../pages/BookPage');
const { BooksPage } = require('../pages/BooksPage');
const { mockBook, mockBooksList, mockBookError } = require('../mocks/books');

const book = { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 };

test('Книга отображается полностью', async ({ page }) => {
  const bookPage = new BookPage(page);
  await mockBook(page, book);
  await bookPage.goto(1);

  await expect(bookPage.title).toHaveText('Clean Code');
  await expect(bookPage.author).toHaveText('Robert Martin');
  await expect(bookPage.year).toHaveText('2008');
  await expect(bookPage.content).toBeVisible();
  await expect(bookPage.loading).toBeHidden();
  await expect(bookPage.error).toBeHidden();
});

test('Год отсутствует → показываем «—»', async ({ page }) => {
  const bookPage = new BookPage(page);
  await mockBook(page, { ...book, year: null });
  await bookPage.goto(1);

  await expect(bookPage.year).toHaveText('—');
});

test('Ссылка «← К списку» ведёт на /books.html', async ({ page }) => {
  const bookPage = new BookPage(page);
  const booksPage = new BooksPage(page);
  await mockBook(page, book);
  await mockBooksList(page, [book]);
  await bookPage.goto(1);

  await bookPage.backLink.click();
  await expect(page).toHaveURL(/\/books\.html$/);
  await expect(booksPage.items).toHaveCount(1);
});

test('404 → книга не найдена', async ({ page }) => {
  const bookPage = new BookPage(page);
  await mockBookError(page, 404);
  await bookPage.goto(999);

  await expect(bookPage.error).toHaveText('Книга не найдена');
  await expect(bookPage.error).toBeVisible();
  await expect(bookPage.content).toBeHidden();
  await expect(bookPage.loading).toBeHidden();
});
