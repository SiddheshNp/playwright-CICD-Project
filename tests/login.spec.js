import { test, expect } from '@playwright/test';

test('user can log in and see the inventory page', async ({ page }) => {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;

  // Fail with a clear message if local environment variables are missing.
  expect(username, 'Set TEST_USERNAME in your .env file or CI secrets').toBeTruthy();
  expect(password, 'Set TEST_PASSWORD in your .env file or CI secrets').toBeTruthy();

  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('invalid login shows an error message', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('invalid_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
