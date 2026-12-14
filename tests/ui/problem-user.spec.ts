import { test, expect } from '../../fixtures/test-fixtures';
import { Page } from '@playwright/test';

async function getImageSources(page: Page): Promise<string[]> {
  return page
    .locator('.inventory_item img')
    .evaluateAll((imgs) => imgs.map((img) => (img as HTMLImageElement).getAttribute('src') ?? ''));
}

test.describe('BUG-001: product images', () => {
  test('standard_user sees a different image for each product @regression', async ({ page, loginAs }) => {
    await loginAs('standard_user');
    const sources = await getImageSources(page);
    expect(sources.length).toBeGreaterThan(0);
    expect(new Set(sources).size).toBe(sources.length);
  });

  test('problem_user sees a different image for each product @known-bug', async ({ page, loginAs }) => {
    test.fail(true, 'Known defect BUG-001: every product shows the same dog image');
    await loginAs('problem_user');
    const sources = await getImageSources(page);
    expect(sources.length).toBeGreaterThan(0);
    expect(new Set(sources).size).toBe(sources.length);
  });
});

test.describe('BUG-002: sort dropdown', () => {
  test('standard_user can sort Z to A @regression', async ({ page, loginAs, inventoryPage }) => {
    await loginAs('standard_user');
    await inventoryPage.sortBy('za');
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)'
    );
  });

  test('problem_user can sort Z to A @known-bug', async ({ page, loginAs, inventoryPage }) => {
    test.fail(true, 'Known defect BUG-002: dropdown reverts to A to Z and the order does not change');
    await loginAs('problem_user');
    await inventoryPage.sortBy('za');
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('za');
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)'
    );
  });
});