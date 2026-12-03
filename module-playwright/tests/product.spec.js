import { test, expect } from '@playwright/test';


test('User sees details of an available product', async ({ page }) => {

  //Given: User is on the product catalog page
  await page.goto('/');

  //When: User selects combination pliers
  await page.getByText('Combination Pliers', { exact: true }).click();

  //Then:Product datails are displayed
  await expect(page.locator ('[data-test="product-name"]'))
    .toHaveText('Combination Pliers');
  await expect(page.locator ('[data-test="unit-price"]'))
    .toBeVisible();
  await expect(page.locator ('[data-test="product-description"]'))
    .toBeVisible();
  await expect(page.locator ('[data-test="add-to-cart"]'))
    .toBeVisible();
});