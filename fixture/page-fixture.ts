import {test as base, expect} from '@playwright/test';
import { LoginPage } from '../page-objects/login-page';
import { StudentRegistrationForm } from '../page-objects/student-registration-form';
import { StudentRegistrationRequiredFieldForm } from '../page-objects/student-registration-requiredfield-form';
import { BookStorePage } from '../page-objects/book-store-page';
import { ProfilePage } from '../page-objects/profile-page';
import { BookStoreApiClient } from '../api-clients/book-store-api-client';


type MyFixtures = {
    loginPage: LoginPage;
    studentRegistrationForm: StudentRegistrationForm;
    studentRegistrationRequiredFieldForm: StudentRegistrationRequiredFieldForm;
    bookStorePage: BookStorePage;
    profilePage: ProfilePage;
    bookStoreApiClient: BookStoreApiClient;

};



export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    studentRegistrationForm: async ({ page }, use) => {
        await use(new StudentRegistrationForm(page));
    },
    studentRegistrationRequiredFieldForm: async ({ page }, use) => {
        await use(new StudentRegistrationRequiredFieldForm(page));
    },
    bookStorePage: async ({ page }, use) => {
        await use(new BookStorePage(page));
    },
    profilePage: async ({ page }, use) => {
        await use(new ProfilePage(page));
    },
    bookStoreApiClient: async ({ request }, use) => {
        await use(new BookStoreApiClient(request));
    }
})    






