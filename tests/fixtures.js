const { test: base, expect } = require('@playwright/test');

// Не позволяем тестам случайно обратиться к реальному API.
const test = base.extend({
  page: async ({ page }, use) => {
    const unexpected = [];
    await page.route('**/api/**', async route => {
      unexpected.push(route.request().method() + ' ' + route.request().url());
      await route.abort('failed');
    });

    await use(page);
    expect(unexpected, 'Все API-запросы должны быть замоканы').toEqual([]);
  }
});

module.exports = { test, expect };
