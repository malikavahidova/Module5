
import { test, expect } from '@playwright/test';

test('Customer searches for exact product', async ({ page }) => {

    //given: Customer is on the product catalog page
    await page.goto('/');

    //when: Customer searches for Combination Pliers
    await page.locator('[data-test="search-query"]')
        .fill('Combination Pliers');

    await page.locator('[data-test="search-submit"]').click();

    //then: Search results contain the correct product
    const products = page.locator('[data-test="product-name"]');

    await expect(products).toHaveCount(1);

    await expect(products.first())
        .toHaveText('Combination Pliers');
});
