import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';

test.describe('Empeo Registration', () => {

  test('Successful registration flow', async ({ page }) => {
    const register = new RegisterPage(page);

    await register.goto();
    await register.fillPhone('0967690708');
    await register.fillPromo('FREE15DAY');
    await register.submit();

    await register.fillOTP('123456');

    await expect(page).toHaveURL(/success/);
  });

  test('Invalid phone format', async ({ page }) => {
    const register = new RegisterPage(page);

    await register.goto();
    await register.fillPhone('123');
    await register.submit();

    await register.expectError('Invalid phone');
  });

  test('Empty required fields', async ({ page }) => {
    const register = new RegisterPage(page);

    await register.goto();
    await register.submit();

    await register.expectError('required');
  });

  test('Wrong OTP', async ({ page }) => {
    const register = new RegisterPage(page);

    await register.goto();
    await register.fillPhone('0967690708');
    await register.submit();

    await register.fillOTP('000000');

    await register.expectError('Invalid OTP');
  });

});
