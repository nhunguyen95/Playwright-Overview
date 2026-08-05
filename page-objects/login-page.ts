import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
    page: Page
    usernameInput: Locator
    passwordInput: Locator
    loginButton: Locator
    usernameValue: Locator

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#userName');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login');
        this.usernameValue = page.locator('#userName-value');
    }

    async navigateToLoginPage() {
        await this.page.goto('https://demoqa.com/login');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginSuccessfully(username: string) {
        await expect(this.usernameValue).toHaveText(username);
    }
}
