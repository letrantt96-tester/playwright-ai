import { test, expect } from '@playwright/test';

const KEYWORD = 'ISTQB';

test('ECOM-2: Search shows relevant results', async ({ page }) => {
  await test.step('Open the homepage', async () => {
    await page.goto('/');
  });

  await test.step(`Search for "${KEYWORD}" from the header`, async () => {
    // The header holds several copies of the search form; only one is visible at a time.
    await page.getByTitle('Search for a product').filter({ visible: true }).click();
    const searchBox = page.getByPlaceholder('Search products…').filter({ visible: true });
    await searchBox.fill(KEYWORD);
    await searchBox.press('Enter');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(`Search results: “${KEYWORD}”`);
  });

  const products = page.locator('ul.products > li.product');

  await test.step('Every result contains the keyword in its name', async () => {
    // Guard: without results the loop below would pass without checking anything.
    await expect(products).not.toHaveCount(0);
    for (const product of await products.all()) {
      await expect.soft(product.getByRole('heading', { level: 2 })).toContainText(KEYWORD);
    }
  });

  await test.step('"Showing all X results" matches the number of results', async () => {
    // X is 6 at the time of writing; compare with the real count because the catalogue can change.
    const total = await products.count();
    await expect(page.locator('.woocommerce-result-count')).toHaveText(`Showing all ${total} results`);
  });
});
