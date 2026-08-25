import { test, expect } from '@playwright/test';

test.describe('Product List Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/phones');
  });

  test('should display the page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Phone Store/);
  });

  test('should show the header with logo', async ({ page }) => {
    const logo = page.locator('.header__logo-text');
    await expect(logo).toBeVisible();
    await expect(logo).toHaveText('Phone Store');
  });

  test('should load and display products', async ({ page }) => {
    const items = page.locator('app-item');
    await expect(items.first()).toBeVisible({ timeout: 10000 });
    const count = await items.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display product cards with brand, model and price', async ({ page }) => {
    const firstItem = page.locator('app-item').first();
    await expect(firstItem).toBeVisible({ timeout: 10000 });

    await expect(firstItem.locator('.item__brand')).not.toBeEmpty();
    await expect(firstItem.locator('.item__model')).not.toBeEmpty();
    await expect(firstItem.locator('.item__price')).not.toBeEmpty();
  });

  test('should display product images', async ({ page }) => {
    const firstItem = page.locator('app-item').first();
    await expect(firstItem).toBeVisible({ timeout: 10000 });

    const img = firstItem.locator('img');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).toContain('http');
  });

  test('should have search input', async ({ page }) => {
    const searchInput = page.locator('.search__input');
    await expect(searchInput).toBeVisible();
  });

  test('should filter products by brand', async ({ page }) => {
    await page.locator('app-item').first().waitFor({ timeout: 10000 });

    const searchInput = page.locator('.search__input');
    await searchInput.click();
    await searchInput.pressSequentially('Acer', { delay: 50 });

    await page.waitForTimeout(1000);

    const items = page.locator('app-item');
    const count = await items.count();
    expect(count).toBeGreaterThan(0);

    const firstBrand = await items.first().locator('.item__brand').textContent();
    expect(firstBrand?.toLowerCase()).toContain('acer');
  });

  test('should filter products by model', async ({ page }) => {
    await page.locator('app-item').first().waitFor({ timeout: 10000 });

    const searchInput = page.locator('.search__input');
    await searchInput.click();
    await searchInput.pressSequentially('Liquid', { delay: 50 });

    await page.waitForTimeout(1000);

    const items = page.locator('app-item');
    const count = await items.count();
    expect(count).toBeGreaterThan(0);

    const firstModel = await items.first().locator('.item__model').textContent();
    expect(firstModel?.toLowerCase()).toContain('liquid');
  });

  test('should show all products when search is cleared', async ({ page }) => {
    await page.locator('app-item').first().waitFor({ timeout: 10000 });
    const initialCount = await page.locator('app-item').count();

    const searchInput = page.locator('.search__input');
    await searchInput.click();
    await searchInput.pressSequentially('Acer', { delay: 50 });
    await page.waitForTimeout(1000);

    await searchInput.clear();
    await page.waitForTimeout(1000);

    const finalCount = await page.locator('app-item').count();
    expect(finalCount).toBe(initialCount);
  });

  test('should navigate to product detail on click', async ({ page }) => {
    await page.locator('app-item').first().waitFor({ timeout: 10000 });

    const firstItem = page.locator('app-item a').first();
    await firstItem.click();

    await expect(page).toHaveURL(/\/phones\//);
  });

  test('should have cart icon in header', async ({ page }) => {
    const cartIcon = page.locator('.header__cart-icon');
    await expect(cartIcon).toBeVisible();
  });
});