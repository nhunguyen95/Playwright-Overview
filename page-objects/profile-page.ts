import { expect, Locator, Page } from "@playwright/test";

export class ProfilePage {
    page: Page
    bookRows: Locator
    deleteIcon: Locator
    confirmDeleteOkButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.bookRows = page.locator('//table/tbody/tr');
        this.deleteIcon = page.locator('//span[@id="see-book-Git Pocket Guide"]/ancestor::tr//span[@title="Delete"]');
        this.confirmDeleteOkButton = page.locator('#closeSmallModal-ok');
    }

    async navigateToProfilePage() {
        await this.page.goto('https://demoqa.com/profile');
    }

    getBookRow(title: string): Locator {
        return this.bookRows.filter({ hasText: title });
    }

    async deleteBook(title: string) {
        await this.deleteIcon.click();
        await this.confirmDeleteOkButton.click();
    }

    async verifyBookNotDisplayed(title: string) {
        await expect(this.getBookRow(title)).toHaveCount(0);
    }
}
