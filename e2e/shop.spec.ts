import { expect, test, type Page } from '@playwright/test';

async function clearCartStorage(page: Page) {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
}

test.describe('Mini-shop cart persistence and navigation', () => {
  test.beforeEach(async ({ page }) => {
    await clearCartStorage(page);
  });

  test('adds product to cart and keeps it across navigation and reload', async ({ page }) => {
    await expect(page.getByTestId('cart-count')).toHaveText('0');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await expect(page.getByTestId('cart-count')).toHaveText('1');
    await expect(page.getByTestId('cart-total')).toHaveText('79.99');

    await page.getByRole('link', { name: 'Open cart' }).click();
    await expect(page).toHaveURL(/\/cart$/u);
    await expect(page.getByText('Wireless Headphones')).toBeVisible();

    await page.reload();
    await expect(page.getByTestId('qty-1')).toHaveText('1');
    await expect(page.getByTestId('cart-total')).toHaveText('79.99');
  });
});

test.describe('Mini-shop quantity and theme', () => {
  test.beforeEach(async ({ page }) => {
    await clearCartStorage(page);
  });

  test('changes item quantity and removes item when decreased to zero', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.getByRole('link', { name: 'Open cart' }).click();

    await page.getByRole('button', { name: /increase quantity/iu }).click();
    await expect(page.getByTestId('qty-1')).toHaveText('2');
    await expect(page.getByTestId('cart-total')).toHaveText('159.98');

    await page.getByRole('button', { name: /decrease quantity/iu }).click();
    await page.getByRole('button', { name: /decrease quantity/iu }).click();
    await expect(page.getByText('Your cart is empty')).toBeVisible();
  });

  test('toggles light and dark theme', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');

    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
