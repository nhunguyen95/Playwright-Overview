import { APIRequestContext } from "@playwright/test";

export class BookStoreApiClient {
    request: APIRequestContext
    baseUrl = 'https://demoqa.com'

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async login(userName: string, password: string): Promise<{ userId: string, token: string }> {
        const res = await this.request.post(`${this.baseUrl}/Account/v1/Login`, {
            data: { userName, password }
        });
        return res.json();
    }

    async getIsbnByTitle(title: string): Promise<string> {
        const res = await this.request.get(`${this.baseUrl}/BookStore/v1/Books`);
        const { books } = await res.json();
        const isbn = books.find((b: any) => b.title === title)?.isbn;
        if (!isbn) throw new Error(`Book "${title}" not found`);
        return isbn;
    }

    async addBookToProfile(userId: string, token: string, isbn: string) {
        await this.request.post(`${this.baseUrl}/BookStore/v1/Books`, {
            headers: { Authorization: `Bearer ${token}` },
            data: { userId, collectionOfIsbns: [{ isbn }] }
        });
    }

    async addBookToProfileByTitle(userName: string, password: string, title: string) {
        const { userId, token } = await this.login(userName, password);
        const isbn = await this.getIsbnByTitle(title);
        await this.addBookToProfile(userId, token, isbn);
    }
}