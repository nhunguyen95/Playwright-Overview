import { test } from '../fixture/page-fixture';

test('Verify that all displayed records match the search criteria', async ({ bookStorePage, page }) => {
    await bookStorePage.navigateToBookStorePage();
    await bookStorePage.searchBook('Design');
    await bookStorePage.verifySearchResultsMatchKeyword('Design');
    await page.waitForTimeout(2000);
    await bookStorePage.searchBook('design');
    await bookStorePage.verifySearchResultsMatchKeyword('design')
    await page.waitForTimeout(2000);
    await bookStorePage.verifySearchResultsCaseInsensitive('Design', 'design');

});