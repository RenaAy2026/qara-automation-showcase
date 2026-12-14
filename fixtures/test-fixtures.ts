import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type PageFixtures = {
  /** Login page object, already opened on the Sauce Demo login screen */
  loginPage: LoginPage;
  /** Product list page object */
  inventoryPage: InventoryPage;
  /** Checkout page object */
  checkoutPage: CheckoutPage;
  /** Logs in as the given Sauce Demo user and waits for the product list */
  loginAs: (username: string) => Promise<void>;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  loginAs: async ({ page, loginPage }, use) => {
    await use(async (username: string) => {
      await loginPage.login(username, 'secret_sauce');
      await expect(page).toHaveURL(/inventory/);
    });
  },
});

export { expect };