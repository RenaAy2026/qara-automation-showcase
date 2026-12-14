import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Shopping', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs('standard_user');
  });

  test('adding one item shows 1 in the cart @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.expectCartCount(1);
  });

  test('removing an item updates the cart count @regression', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.expectCartCount(2);
    await inventoryPage.removeFromCart('sauce-labs-backpack');
    await inventoryPage.expectCartCount(1);
  });

  test('sorting low to high orders prices correctly @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices.length).toBeGreaterThan(0);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});