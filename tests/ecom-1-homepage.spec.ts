import { test, expect } from '@playwright/test';

const MENU_ITEMS = ['Shop', 'Blog', 'Chứng chỉ', 'Playwright', 'Công cụ', 'My Account'];

test('ECOM-1: Homepage is displayed successfully', async ({ page }) => {
  await test.step('Open the homepage', async () => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
  });

  await test.step('Title is correct', async () => {
    // "(DEV)" only exists on Dev, so this test case applies to the Dev environment.
    await expect(page).toHaveTitle('E-Commerce (DEV) – Khoá học QA & Testing');
  });

  await test.step('Main menu shows all items', async () => {
    // The hidden mobile menu is not exposed to getByRole, so only the desktop one matches.
    await expect(page.getByRole('navigation').getByRole('link')).toHaveText(MENU_ITEMS);
  });

  await test.step('Clicking the search icon opens the search box', async () => {
    // The header holds several copies of the search form; only one is visible at a time.
    const searchBox = page.getByPlaceholder('Search products…').filter({ visible: true });
    await expect(searchBox).toHaveCount(0);

    await page.getByTitle('Search for a product').filter({ visible: true }).click();
    await expect(searchBox).toBeVisible();
    // toBeVisible ignores opacity: wait for the fade-in so the screenshot shows the placeholder.
    await expect(page.locator('.header-search-form').filter({ visible: true })).toHaveCSS('opacity', '1');
  });
});
