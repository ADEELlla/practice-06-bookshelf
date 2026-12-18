// Проверяем метод, чтобы GET и POST одного URL не перехватывали друг друга.
async function mockResponse(page, url, method, status, json) {
  await page.route(url, async route => {
    if (route.request().method() !== method) {
      await route.fallback();
      return;
    }
    await route.fulfill({ status, json });
  });
}

async function mockBooksList(page, books) {
  await mockResponse(page, '**/api/books', 'GET', 200, books);
}

async function mockBooksListError(page, status) {
  await mockResponse(page, '**/api/books', 'GET', status, { error: 'Ошибка загрузки' });
}

async function mockBook(page, book) {
  await mockResponse(page, '**/api/books/*', 'GET', 200, book);
}

async function mockBookError(page, status) {
  await mockResponse(page, '**/api/books/*', 'GET', status, { error: 'Not found' });
}

async function mockCreateBookSuccess(page, book) {
  await mockResponse(page, '**/api/books', 'POST', 201, book);
}

async function mockCreateBookError(page, status, error) {
  await mockResponse(page, '**/api/books', 'POST', status, { error });
}

module.exports = {
  mockBooksList, mockBooksListError, mockBook, mockBookError,
  mockCreateBookSuccess, mockCreateBookError
};
