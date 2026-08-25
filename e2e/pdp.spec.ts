import { test, expect } from '@playwright/test';

test.describe('Product Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/phones');
    await page.locator('app-item a').first().waitFor({ timeout: 10000 });
    await page.locator('app-item a').first().click();
    await expect(page).toHaveURL(/\/phones\//);
  });

  test('should display product details', async ({ page }) => {
    await expect(page.locator('.description__brand')).toBeVisible();
    await expect(page.locator('.description__model')).toBeVisible();
    await expect(page.locator('.description__price')).toBeVisible();
  });

  test('should display product image', async ({ page }) => {
    const img = page.locator('app-image img');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).toContain('http');
  });

  test('should display storage options', async ({ page }) => {
    const storageSection = page.locator('.actions__group').first();
    await expect(storageSection).toBeVisible();

    const storageButtons = storageSection.locator('.actions__option');
    const count = await storageButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display color options', async ({ page }) => {
    const colorSection = page.locator('.actions__group').nth(1);
    await expect(colorSection).toBeVisible();

    const colorButtons = colorSection.locator('.actions__option');
    const count = await colorButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should have add to cart button', async ({ page }) => {
    const addButton = page.locator('.actions__button');
    await expect(addButton).toBeVisible();
    await expect(addButton).toHaveText('Añadir a la cesta');
  });

  test('should select storage option', async ({ page }) => {
    const storageButtons = page.locator('.actions__group').first().locator('.actions__option');
    const secondStorage = storageButtons.nth(1);

    if (await secondStorage.isVisible()) {
      await secondStorage.click();
      await expect(secondStorage).toHaveClass(/selected/);
    }
  });

  test('should select color option', async ({ page }) => {
    const colorButtons = page.locator('.actions__group').nth(1).locator('.actions__option');
    const secondColor = colorButtons.nth(1);

    if (await secondColor.isVisible()) {
      await secondColor.click();
      await expect(secondColor).toHaveClass(/selected/);
    }
  });

  test('should show popup on add to cart', async ({ page }) => {
    const addButton = page.locator('.actions__button');
    await addButton.click();

    const popup = page.locator('.popup-overlay');
    await expect(popup).toBeVisible({ timeout: 10000 });

    const message = page.locator('.popup__message');
    await expect(message).toBeVisible();
  });

  test('should close popup when clicking close button', async ({ page }) => {
    const addButton = page.locator('.actions__button');
    await addButton.click();

    const popup = page.locator('.popup-overlay');
    await expect(popup).toBeVisible({ timeout: 10000 });

    await page.locator('.popup__close').click();
    await expect(popup).not.toBeVisible();
  });

  test('should close popup when clicking overlay', async ({ page }) => {
    const addButton = page.locator('.actions__button');
    await addButton.click();

    const popup = page.locator('.popup-overlay');
    await expect(popup).toBeVisible({ timeout: 10000 });

    await popup.click({ position: { x: 10, y: 10 } });
    await expect(popup).not.toBeVisible();
  });

  test('should have back link to product list', async ({ page }) => {
    const backLink = page.locator('.pdp__back-link');
    await expect(backLink).toBeVisible();
    await expect(backLink).toHaveAttribute('href', '/phones');
  });

  test('should navigate back to product list', async ({ page }) => {
    const backLink = page.locator('.pdp__back-link');
    await backLink.click();

    await expect(page).toHaveURL('/phones');
  });

  test('should display product specifications', async ({ page }) => {
    const specs = page.locator('.specs');
    await expect(specs).toBeVisible();

    const specItems = page.locator('.specs__item');
    const count = await specItems.count();
    expect(count).toBeGreaterThan(0);
  });
});