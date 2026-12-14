import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Login', () => {
  test('valid user can log in @smoke', async ({ page, loginPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('wrong password shows an error @regression', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  test('locked out user cannot log in @regression', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectError('this user has been locked out');
  });
});