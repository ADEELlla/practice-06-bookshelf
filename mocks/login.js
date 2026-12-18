async function mockLoginSuccess(page, data) {
  await page.route('**/api/login', async route => {
    if (route.request().method() !== 'POST') return route.fallback();
    await route.fulfill({ status: 200, json: data });
  });
}

async function mockLoginError(page, status = 401) {
  await page.route('**/api/login', async route => {
    if (route.request().method() !== 'POST') return route.fallback();
    await route.fulfill({ status, json: { error: 'Invalid credentials' } });
  });
}

async function mockLoginNetworkError(page) {
  await page.route('**/api/login', async route => {
    if (route.request().method() !== 'POST') return route.fallback();
    await route.abort('failed');
  });
}

module.exports = { mockLoginSuccess, mockLoginError, mockLoginNetworkError };
