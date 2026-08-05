import { test } from '../fixture/page-fixture'; 


test('Register Student Form Required Fields Successfully', async ({ studentRegistrationRequiredFieldForm, page }) => {
   await studentRegistrationRequiredFieldForm.navigateToStudentRegistrationForm();
   await studentRegistrationRequiredFieldForm.fillStudentForm('Helena', 'Nguyen',
         'Other', '0901482176');
    await studentRegistrationRequiredFieldForm.verifyConfirmationMessage();
    await studentRegistrationRequiredFieldForm.verifyStudentInformation('Helena', 'Nguyen',
         'Other', '0901482176');
    await page.waitForTimeout(2000);

});

