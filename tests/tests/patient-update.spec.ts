import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { BranchPage } from '../pages/BranchPage';
import { PatientPage } from '../pages/PatientPage';

test(
    'Update Patient',
    async ({ page }) => {

        const loginPage =
            new LoginPage(page);

        const branchPage =
            new BranchPage(page);

        const patientPage =
            new PatientPage(page);

        await loginPage.login(
            'admin',
            '123456'
        );

        await branchPage.selectBranch(
            'BP-00001'
        );

        await patientPage.searchPatient(
            'PAT00001'
        );

        await page
            .locator('tbody tr')
            .first()
            .dblclick();

        await patientPage.updatePatient();

        await loginPage.logout();
    }
);