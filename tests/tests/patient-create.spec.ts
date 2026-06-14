import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BranchPage } from '../pages/BranchPage';
import { PatientPage } from '../pages/PatientPage';
import { generatePatient } from '../test-data/patientData';

test(
    'Create Patient',
    async ({ page }) => {

        const patient =
            generatePatient();

        const loginPage =
            new LoginPage(page);

        const branchPage =
            new BranchPage(page);

        const patientPage =
            new PatientPage(page);

        await loginPage.login(
            'erp',
            'Symphony@2025'
        );

        await branchPage.selectBranch(
            'BP-00001'
        );

        await patientPage.openCreatePage();

        await patientPage.createPatient(
            patient
        );

        await patientPage.addDocument(
            patient
        );

        await patientPage.addAddress(
            patient
        );

        await patientPage.addContact(
            patient
        );

        //await patientPage.addVisit();
        await patientPage.addVisit(patient);

        await patientPage.addAllergy();

        await patientPage.addMedicalHistory();

        await patientPage.addFamilyHistory();

        await patientPage.addInsurance(
            patient
        );

        await patientPage.updatePatient();

        console.log(
            patientPage.patientCode
        );

        await loginPage.logout();
    }
);