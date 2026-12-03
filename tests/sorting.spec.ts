import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Варіант 1: Сортування товарів у каталозі', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('сортування за спаданням ціни (hilo) впорядковує товари від найдорожчого до найдешевшого', async ({ page }) => {
    const sortDropdown = page.getByTestId('product-sort-container');
    await sortDropdown.selectOption('hilo');
    await expect(sortDropdown).toHaveValue('hilo');

    const priceLocators = page.getByTestId('inventory-item-price');
    await expect(priceLocators).toHaveCount(6);

    const priceTexts = await priceLocators.allTextContents();
    const prices = priceTexts.map((text) => Number(text.replace('$', '')));
    const expectedSortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expectedSortedPrices);
  });

  test('сортування за назвою від Z до A встановлює коректні перший і останній елементи', async ({ page }) => {
    const sortDropdown = page.getByTestId('product-sort-container');
    await sortDropdown.selectOption('za');
    await expect(sortDropdown).toHaveValue('za');

    const itemNames = page.getByTestId('inventory-item-name');
    await expect(itemNames).toHaveCount(6);

    // Очікувальне твердження безпосередньо над локаторами першого та останнього елементів
    await expect(itemNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(itemNames.last()).toHaveText('Sauce Labs Backpack');
  });

});