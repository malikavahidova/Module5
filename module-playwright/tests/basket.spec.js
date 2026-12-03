import { test, expect } from '@playwright/test';

test('Customer adds product to basket', async ({ page }) => {

//given: Product is available 
await page.goto('/');
await page.getByText('Combination Pliers', { exact: true }).click();

const price = await page.locator('[data-test="unit-price"]').innerText();

//when: Customer adds product to basket
await page.locator('[data-test="add-to-cart"]').click();

//then: Basket quantity should be 1
await expect(page.locator('[data-test="card-quantity"]'))
    .toHaveText('1');
await page.locator('[data-test="nav-card"]').click();

// verify product name
await expect(page.locator('[data-test="product-title"]'))
    .toHaveText('Combination Pliers');
// verify product quantity
await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveText('1');
// verify product price
await expect(page.locator('[data-test="product-price"]'))
    .toHaveText(price);
});