import { expect, Locator, Page } from "@playwright/test";

export class BookStorePage {
    page: Page
    searchBoxInput: Locator
    bookRows: Locator

    constructor(page: Page) {
        this.page = page;
        this.searchBoxInput = page.locator('#searchBox');
        this.bookRows = page.locator('//table/tbody/tr');        
    }

    async navigateToBookStorePage() {
        await this.page.goto('https://demoqa.com/books');
    }

    async searchBook(keyword: string) {
        await this.searchBoxInput.fill(keyword);
        await this.page.waitForTimeout(500); 
    }

    async getAllRowTexts(): Promise<string[]> {
        return await this.bookRows.allInnerTexts(); // gồm Title, Author, Publisher
    }

    async verifySearchResultsMatchKeyword(keyword: string) {
        const rowTexts = await this.getAllRowTexts();
        for (const rowText of rowTexts) {
            expect(rowText.toLowerCase()).toContain(keyword.toLowerCase());
        }
    }

    async verifySearchResultsCaseInsensitive(keywordUpperCase: string, keywordLowerCase: string) {
        await this.searchBook(keywordUpperCase);
        const upperCaseResults = await this.getAllRowTexts();

        await this.searchBook(keywordLowerCase);
        const lowerCaseResults = await this.getAllRowTexts();

        expect(lowerCaseResults).toEqual(upperCaseResults);
    }
}
