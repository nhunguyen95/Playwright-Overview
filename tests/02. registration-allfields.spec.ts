import { test } from '../fixture/page-fixture'; 


test('Register Student Form Successfully', async ({ studentRegistrationForm, page }) => {
   await studentRegistrationForm.navigateToStudentRegistrationForm();
   await studentRegistrationForm.fillStudentForm('Nhu', 'Nguyen', 'nhunguyen123@mail.com',
         'Female', '0901482176', '01 Sep 2000', 'Maths', ['Sports'], 
         '123 ABC Street', 'NCR', 'Delhi');
    await studentRegistrationForm.verifyConfirmationMessage();
    await studentRegistrationForm.verifyStudentInformation('Nhu', 'Nguyen', 'nhunguyen123@mail.com',
         'Female', '0901482176', '01 September,2000', 'Maths', ['Sports'], 
         '123 ABC Street', 'NCR', 'Delhi');
    await page.waitForTimeout(2000);

});

