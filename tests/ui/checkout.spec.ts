import { test } from '../../fixtures/test-fixtures';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginAs, inventoryPage, checkoutPage }) => {
    await loginAs('standard_user');
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await checkoutPage.startCheckout();
  });

  test('customer can complete an order @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo('Test', 'User', '12345');
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test('empty first name shows an error @regression', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo('', 'User', '12345');
    await checkoutPage.expectError('First Name is required');
  });

  test('empty postal code shows an error @regression', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo('Test', 'User', '');
    await checkoutPage.expectError('Postal Code is required');
  });
});