import { expect, Locator, Page } from "@playwright/test";

export class StudentRegistrationForm {
    page: Page
    firstNameInput: Locator
    lastNameInput: Locator
    emailInput: Locator
    genderMale: Locator
    genderFemale: Locator
    genderOther: Locator
    mobileInput: Locator
    dateOfBirthInput: Locator
    subjectsDropdown: Locator
    subjectsvalueMaths: Locator
    hobbiesSports: Locator
    hobbiesReading: Locator
    hobbiesMusic: Locator
    currentAddressInput: Locator
    stateDropdown: Locator
    StateValueNCR: Locator
    cityDropdown: Locator
    cityValueDelhi: Locator   
    submitButton: Locator
    titleThanksforSubmitting: Locator
    studentNameValue: Locator
    studentEmailValue: Locator
    genderValue: Locator
    mobileValue: Locator
    dateOfBirthValue: Locator
    subjectsValue: Locator
    hobbiesValue: Locator
    addressValue: Locator
    stateAndCityValue: Locator

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.emailInput = page.locator('#userEmail');
        this.genderMale = page.locator('//input[@name="gender" and @value="Male"]');
        this.genderFemale = page.locator('//input[@name="gender" and @value="Female"]');
        this.genderOther = page.locator('//input[@name="gender" and @value="Other"]');
        this.mobileInput = page.locator('#userNumber');
        this.dateOfBirthInput = page.locator('#dateOfBirthInput');
        this.subjectsDropdown = page.locator('#subjectsContainer');
        this.subjectsvalueMaths = page.locator("//div[@id='subjectsContainer']//div[text()='Maths']");
        this.hobbiesSports = page.locator('//label[text()="Sports"]/preceding-sibling::input');
        this.hobbiesReading = page.locator('//label[text()="Reading"]/preceding-sibling::input');
        this.hobbiesMusic = page.locator('//label[text()="Music"]/preceding-sibling::input');
        this.currentAddressInput = page.locator('#currentAddress');
        this.stateDropdown = page.locator('#state');
        this.StateValueNCR = page.locator("//div[@id='state']//div[text()='NCR']");
        this.cityDropdown = page.locator('#city');
        this.cityValueDelhi = page.locator("//div[@id='city']//div[text()='Delhi']");
        this.submitButton = page.locator('#submit');
        this.titleThanksforSubmitting = page.locator("//div[@id='example-modal-sizes-title-lg']");
        this.studentNameValue = page.locator('//td[text()="Student Name"]/following-sibling::td');
        this.studentEmailValue = page.locator('//td[text()="Student Email"]/following-sibling::td')
        this.genderValue = page.locator('//td[text()="Gender"]/following-sibling::td')
        this.mobileValue = page.locator('//td[text()="Mobile"]/following-sibling::td')
        this.dateOfBirthValue = page.locator('//td[text()="Date of Birth"]/following-sibling::td')
        this.subjectsValue = page.locator('//td[text()="Subjects"]/following-sibling::td')
        this.hobbiesValue = page.locator('//td[text()="Hobbies"]/following-sibling::td')
        this.addressValue = page.locator('//td[text()="Address"]/following-sibling::td')
        this.stateAndCityValue = page.locator('//td[text()="State and City"]/following-sibling::td')
    }    

    async navigateToStudentRegistrationForm() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async fillStudentForm(firstName: string, lastName: string, Email: string, 
        gender: 'Male' | 'Female' | 'Other',
        mobile: string, dateOfBirth: string, subjects: string, hobbies: string[], 
        currentAddress: string, state: string, city: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(Email);
        for (const genderOption of ['Male', 'Female', 'Other']) {
            if (genderOption === gender) {
                await this.page.locator(`//input[@name="gender" and @value="${gender}"]`).check();
            }
        }
        await this.mobileInput.fill(mobile);
        await this.dateOfBirthInput.fill(dateOfBirth);
        await this.subjectsDropdown.click();
        await this.page.locator(`//div[@id="subjectsContainer"]//input`).fill(subjects);
        await this.subjectsvalueMaths.click();
        for (const hobby of hobbies) {
            await this.page.locator(`//label[text()="${hobby}"]/preceding-sibling::input`).check();
        }
        await this.currentAddressInput.fill(currentAddress);
        await this.stateDropdown.click();
        await this.page.locator(`//div[@id='state']//div[text()='${state}']`).click();
        await this.cityDropdown.click();
        await this.page.locator(`//div[@id='city']//div[text()='${city}']`).click();
        await this.submitButton.click();
    }

    async verifyConfirmationMessage(){
        await expect(this.titleThanksforSubmitting).toHaveText('Thanks for submitting the form');
    }
    
    async verifyStudentInformation(firstName: string, lastName: string, Email: string,
        gender: 'Male' | 'Female' | 'Other', mobile: string, dateOfBirth: string, subjects: string, hobbies: string[],
        currentAddress: string, state: string, city: string) {
        await expect(this.studentNameValue).toHaveText(`${firstName} ${lastName}`);
        await expect(this.studentEmailValue).toHaveText(Email);
        await expect(this.genderValue).toHaveText(gender);
        await expect(this.mobileValue).toHaveText(mobile);
        await expect(this.dateOfBirthValue).toHaveText(dateOfBirth);
        await expect(this.subjectsValue).toHaveText(subjects);
        await expect(this.hobbiesValue).toHaveText(hobbies.join(', '));
        await expect(this.addressValue).toHaveText(currentAddress);
        await expect(this.stateAndCityValue).toHaveText(`${state} ${city}`);

    }
}