import { test } from '../fixture/page-fixture';

test('Login successfully', async ({ loginPage, page }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login('nhunguyen', 'nhunguyen@123');
    await loginPage.verifyLoginSuccessfully('nhunguyen');

    await page.waitForTimeout(5000);
});
//logout successfully



