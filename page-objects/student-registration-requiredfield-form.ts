import { expect, Locator, Page } from "@playwright/test";

export class StudentRegistrationRequiredFieldForm {
    page: Page
    firstNameInput: Locator
    lastNameInput: Locator
    genderMale: Locator
    genderFemale: Locator
    genderOther: Locator
    mobileInput: Locator    
    submitButton: Locator
    titleThanksforSubmitting: Locator
    studentNameValue: Locator
    studentEmailValue: Locator
    genderValue: Locator
    mobileValue: Locator
    dateOfBirthValue: Locator    
    

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.genderMale = page.locator('//input[@name="gender" and @value="Male"]');
        this.genderFemale = page.locator('//input[@name="gender" and @value="Female"]');
        this.genderOther = page.locator('//input[@name="gender" and @value="Other"]');
        this.mobileInput = page.locator('#userNumber');
        this.submitButton = page.locator('#submit');
        this.titleThanksforSubmitting = page.locator("//div[@id='example-modal-sizes-title-lg']");
        this.studentNameValue = page.locator('//td[text()="Student Name"]/following-sibling::td');
        this.studentEmailValue = page.locator('//td[text()="Student Email"]/following-sibling::td')
        this.genderValue = page.locator('//td[text()="Gender"]/following-sibling::td')
        this.mobileValue = page.locator('//td[text()="Mobile"]/following-sibling::td')
        this.dateOfBirthValue = page.locator('//td[text()="Date of Birth"]/following-sibling::td');
    }    

    async navigateToStudentRegistrationForm() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async fillStudentForm(firstName: string, lastName: string, 
        gender: 'Male' | 'Female' | 'Other',
        mobile: string){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
                for (const genderOption of ['Male', 'Female', 'Other']) {
            if (genderOption === gender) {
                await this.page.locator(`//input[@name="gender" and @value="${gender}"]`).check();
            }
        }
        await this.mobileInput.fill(mobile);   
        await this.submitButton.click();
    }

    async verifyConfirmationMessage(){
        await expect(this.titleThanksforSubmitting).toHaveText('Thanks for submitting the form');
    }
    
    async verifyStudentInformation(firstName: string, lastName: string,
        gender: 'Male' | 'Female' | 'Other', mobile: string) {
        await expect(this.studentNameValue).toHaveText(`${firstName} ${lastName}`);
        await expect(this.genderValue).toHaveText(gender);
        await expect(this.mobileValue).toHaveText(mobile);
    }













}