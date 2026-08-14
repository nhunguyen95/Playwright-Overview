import { test } from '../fixture/page-fixture';

test('Delete book successfully', async ({ loginPage, profilePage, bookStoreApiClient, page }) => {
    const bookTitle = 'Git Pocket Guide';

    // Precondition: user already has the book in their collection
    await bookStoreApiClient.addBookToProfileByTitle('nhunguyen', 'nhunguyen@123', bookTitle);

    await loginPage.navigateToLoginPage();
    await loginPage.login('nhunguyen', 'nhunguyen@123');
    await loginPage.verifyLoginSuccessfully('nhunguyen');

    await profilePage.navigateToProfilePage();
    await profilePage.deleteBook(bookTitle);
    await profilePage.verifyBookNotDisplayed(bookTitle);

    // await page.waitForTimeout(2000);
});
