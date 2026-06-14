import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Module', () => {

    test('Valid Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login(
            'erp',
            'Symphony@2025'
        );

        await expect(page).toHaveURL(
            /Dashboard|Branch|Home/
        );
    });

    test('Invalid Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login(
            'wronguser',
            'wrongpass'
        );

        await expect(
            page.locator('.validation-summary-errors')
        ).toBeVisible();
    });

});