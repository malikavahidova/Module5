
import { test, expect } from '@playwright/test';

test('Customer filters and sorts products on the main page', async ({ page }) => {

    test.setTimeout(90000);

    //given: Customer is on the catalog page
    await page.goto('/');

    //when: Customer filters by Pliers category
    const category = page.getByRole('checkbox', {
        name: 'Pliers',
        exact: true
    });

    await category.check();
    await expect(category).toBeChecked();

    //sort products by ascending price
    const sort = page.locator('[data-test="sort"]');

    await sort.selectOption('price,asc');
    await expect(sort).toHaveValue('price,asc');

    //verify prices are sorted
    const prices = page.locator('[data-test="product-price"]');

    await expect.poll(async () => {
        const values = (await prices.allTextContents())
            .map(price => Number(price.replace(/[^0-9.]/g, '')));

        return values.length > 1 &&
            values.every((price, index) =>
                index === 0 || price >= values[index - 1]
            );
    }).toBe(true);

    //verify product categories
    const products = page.locator('[data-test="product-name"]');

    const links = await products.evaluateAll(elements =>
        elements.map(element => element.closest('a').href)
    );

    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
        await page.goto(link);

        await expect(
            page.getByText('Pliers', { exact: true }).first()
        ).toBeVisible();
    }
});
