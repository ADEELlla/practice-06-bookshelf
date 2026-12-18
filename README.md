# BookShelf — Page Object Model и Playwright

## Запуск

В папке проекта (Node.js 22 или 24):

    npm ci
    npx playwright install chromium
    npm test

Сервер запускается автоматически. Для запуска с видимым браузером:

    npm run test:headed

Для просмотра отчёта:

    npm test -- --reporter=list,html
    npm run report

## Структура

- pages/BooksPage.js — список книг и переходы.
- pages/BookPage.js — карточка книги.
- pages/NewBookPage.js — форма добавления книги.
- pages/LoginPage.js — страница входа.
- mocks/books.js, mocks/login.js — моки ответов API по URL и HTTP-методу.
- tests/fixtures.js — блокировка обращений к незамоканным API.
- tests/books.spec.js — 5 тестов.
- tests/book.spec.js — 4 теста.
- tests/new-book.spec.js — 4 теста.
- tests/login.spec.js — 3 теста.

Во всех тестах используется Page Object Model. Локаторы определены в конструкторах, а действия выполняются методами классов. Каждый тест получает отдельный браузерный контекст. GET и POST одного URL мокируются независимо с помощью route.fallback().

В тесте POST ожидание waitForRequest создаётся до submitForm(), затем проверяется postDataJSON(), в том числе тип year (number). При переходе между страницами моки предусмотрены для обеих страниц.

## Результаты

16 из 16 тестов прошли в Chromium за 7.3 секунды. Исходные HTML, JS и CSS приложения не изменены. Файл server.js перенесён из public/ в корень проекта без изменений, чтобы исходная команда npm start и раздача public/ работали корректно.

Скриншот официального отчёта — bookshelf-test-results.png. HTML-отчёт можно получить повторным запуском тестов. Текстовый вывод — test-run.txt.

Отчёт по практической работе: [Practice-6-Bookshelf-Report.pdf](Practice-6-Bookshelf-Report.pdf).
