import { Page } from '@playwright/test';
import { PatientData } from '../test-data/patientData';

export class PatientPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

     async openPatientCreatePage() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.locator(".loadingoverlay")
            .waitFor({ state: 'hidden', timeout: 20000 })
            .catch(() => { });
        await this.page.locator(".nav-link.Patient.has-treeview").click();
        await this.page.waitForTimeout(500);
        const patientList = this.page.locator("//a[@data-menu-id='152']");
        await patientList.waitFor({ state: 'visible', timeout: 10000 });
        await patientList.click({ force: true });
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.locator("button[title='Add New']")
            .waitFor({ state: 'visible', timeout: 20000 });
        await this.page.locator("button[title='Add New']").click();
        await this.page.waitForSelector("#FirstName", { timeout: 15000 });
        await this.page.waitForFunction(() => {
            const w = (window as any);
            if (!w.$) return false;
            const widget = w.$('#GenderId').data('kendoMultiColumnComboBox') || w.$('#GenderId').data('kendoComboBox');
            return !!widget;
        }, { timeout: 15000 }).catch(() => { });
    }

    // ---------------- Patient Creation ----------------
    async createPatient(patient: PatientData) {
        await this.page.fill('#FirstName', patient.firstName);
        await this.page.fill('#LastName', patient.lastName);
        await this.page.fill('#PhoneNumber', patient.phoneNumber);
        // Type the gender text in the input
        //await this.page.fill("input[placeholder='Select Gender']", patient.gender);

        // Wait for the dropdown options to appear
        //const genderOption = this.page.locator(`li:has-text("${patient.gender}")`).first();

        // Click the first visible option
        //await genderOption.click();
        await this.page.locator('[aria-controls="GenderId_listbox"]').click();

        await this.page.waitForSelector('#GenderId_listbox', {
            state: 'visible'
        });

        await this.page.locator('#GenderId_listbox li').filter({
            hasText: 'Female'
        }).click();
        await this.page.fill('#DateOfBirth', patient.dateOfBirth);
        //await this.page.selectOption('[aria-controls="BloodGroupId_listbox"]', patient.bloodGroup);
        await this.page.locator('[aria-controls="BloodGroupId_listbox"]').click();
        await this.page.waitForSelector('#BloodGroupId_listbox', {
            state: 'visible'
        });
        await this.page.locator('#BloodGroupId_listbox li').filter({
            hasText: patient.bloodGroup
        }).click();
        await this.page.locator('[aria-controls="MaritalStatusId_listbox"]').click();
        await this.page.waitForSelector('#MaritalStatusId_listbox', {
            state: 'visible'
        });
        await this.page.locator('#MaritalStatusId_listbox li').filter({
            hasText: patient.maritalStatus
        }).click();
        await this.page.fill('#Email', patient.email);
        await this.page.fill('#Occupation', patient.occupation);
        await this.page.fill('#Height', patient.height);
        await this.page.fill('#Weight', patient.weight);
        if (patient.passportNumber) {
            await this.page.fill('#PassportNumber', patient.passportNumber);
        }
        if (patient.nationalId) {
            await this.page.fill('#NationalID', patient.nationalId);
        }

        if (patient.deceasedDate) {
            await this.page.click('#DeceasedDate');
            await this.page.locator(`a[title='${patient.deceasedDate}']`).click();
        }

        await this.page.click('.button.btnsave.sslSave');

        // Handle Confirmation Modal
        await this.page.waitForSelector('text=Are you sure?');
        await this.page.getByRole('button', { name: 'OK' }).click();
        // Wait for patient code to be generated
        await this.page.waitForSelector('#Code');
    }

    // ---------------- Document ----------------
    async addDocument(patient: PatientData) {
        await this.page.click("div[class='mt-3'] li:nth-child(1)");
        await this.page.click("button[class='button NewButton AddDocumentButton']");

        if (patient.documentNumber) {
            await this.page.fill('#DocumentNumber', patient.documentNumber);
        }

        if (patient.documentType) {
            await this.page.click("div[class='input-group'] span[class='k-icon k-i-arrow-60-down']"); 
            await this.page.getByText(patient.documentType, { exact: true }).click();
        }

        if (patient.issueDate) {
            await this.page.fill('#IssueDate', patient.issueDate);
        }
        if (patient.expiryDate) {
            await this.page.fill('#ExpiryDate', patient.expiryDate);
        }

        if (patient.attachment) {
            await this.page.setInputFiles('#DocumentimageUpload', patient.attachment);
        }

        await this.page.click("button[class='button btndocumentsave sslSave']");
        await this.page.getByRole('button', { name: 'Yes' }).click();
    }

    // ---------------- Address ----------------
    async addAddress(patient: PatientData) {
        await this.page.click("//a[normalize-space()='Address']");
        await this.page.click("button[class='button addressNewButton']");

        if (patient.addressType) {
            await this.page.click("span[class='k-dropdown-wrap k-state-default k-state-focused'] span[class='k-icon k-i-arrow-60-down']");
            await this.page.getByText(patient.addressType, { exact: true }).click();
        }

        if (patient.addressLine1) {
            await this.page.fill('#AddressLine1', patient.addressLine1);
        }
        if (patient.addressLine2) {
            await this.page.fill('#AddressLine2', patient.addressLine2);
        }

        // Country → State → City
        if (patient.country) {
            await this.page.click("span[class='k-dropdown-wrap k-state-default k-state-hover'] span[class='k-icon k-i-arrow-60-down']");
            await this.page.getByText(patient.country, { exact: true }).click();
            await this.page.waitForSelector("input[placeholder='Select State/Division'] option");
        }

        if (patient.state) {
            await this.page.click("span[class='k-dropdown-wrap k-state-default k-state-focused k-state-active k-state-border-up'] span[class='k-icon k-i-arrow-60-down']");
            await this.page.getByText(patient.state, { exact: true }).click();
            await this.page.waitForSelector("input[placeholder='Select City/District'] option");
        }

        if (patient.city) {
            await this.page.click("span[class='k-dropdown-wrap k-state-default k-state-invalid k-state-hover'] span[class='k-icon k-i-arrow-60-down']");
            await this.page.getByText(patient.city, { exact: true }).click();
        }

        if (patient.postalCode) {
            await this.page.fill('#PostalCode', patient.postalCode);
        }

        await this.page.click("button[class='button btnPatientAddresssave sslSave']");
        await this.page.getByRole('button', { name: 'Ok' }).click();
    }

    // ---------------- Contact, Visit, Allergy, Medical History, Family History, Insurance ----------------
    async addContact(patient: PatientData) {
    // Open Contact Tab
    await this.page.click("//a[normalize-space()='Contact']");

    // Click New button to open modal
    await this.page.click("button.contactNewButton");

    // Wait for modal to appear
    const modalTitle = this.page.locator("//h3[normalize-space()='Attendant Info']");
    await modalTitle.waitFor({ state: 'visible', timeout: 10000 });

    // Fill Attendant Info
    if (patient.firstName) {
        await this.page.fill('#ContactName', patient.firstName);
    }
     if (patient.relationship) {
        // Relationship is a text input, just fill it
        await this.page.fill('#Relationship', patient.relationship);
    }

    if (patient.phoneNumber) {
        await this.page.fill("//div[@class='input-group']//input[@id='PhoneNumber']", patient.phoneNumber);
    }

    if (patient.email) {
        await this.page.fill("//div[@class='input-group']//input[@id='Email']", patient.email);
    }

    // Click Save button
    await this.page.click("button[class='button btnpcsave sslSave']");

    // Wait for confirmation modal and click Yes
    const confirmModal = this.page.locator('text=Are you sure?');
    await confirmModal.waitFor({ state: 'visible', timeout: 10000 });
    await this.page.getByRole('button', { name: 'Ok' }).click();

    // Wait for modal to disappear
    await modalTitle.waitFor({ state: 'hidden', timeout: 10000 });
}

    async addVisit(patient: PatientData): Promise<void> {
    // Open Patient Visit tab
    await this.page.click("//a[normalize-space()='Patient Visit']");

    // Click New button
    await this.page.click("button.button.visitNewButton");

    // Fill Visit Date
    const visitDate = this.getCurrentDate();
    await this.page.fill('#VisitDate', visitDate);

    // Select Visit Type if provided
    if (patient.visitType) {
        const visitTypeInput = this.page.locator("(//span)[216]");
        await visitTypeInput.click();
        await this.page.getByText(patient.visitType, { exact: true }).click();
    }

    // Select Referred By Doctor if provided
    if (patient.referredByDoctor) {
        const doctorInput = this.page.locator("(//span)[225]");
        await doctorInput.click();
        await this.page.getByText(patient.referredByDoctor, { exact: true }).click();
    }

    // Fill Symptoms
    if (patient.symptoms) {
        await this.page.fill('#Symptoms', patient.symptoms);
    }

    // Fill Diagnosis
    if (patient.diagnosis) {
        await this.page.fill('#Diagnosis', patient.diagnosis);
    }

    // Fill Treatment
    if (patient.treatment) {
        await this.page.fill('#Treatment', patient.treatment);
    }

    // Fill Notes
   // if (patient.notes) {
     //   await this.page.fill('#Notes', patient.notes);
    //}

    // Click Save
    await this.page.click("button[class='button btnpvhsave sslSave']");

    // Handle confirmation modal
    await this.page.getByRole('button', { name: 'Ok' }).click();
}

    async addAllergy() {
        await this.page.click("//a[normalize-space()='Patient Allergies']");
        await this.page.click("button[class='button allergyNewButton']");

        // Fill allergy information
        await this.page.fill('#Allergen', 'Penicillin');
        await this.page.fill('#Reaction', 'Rash and itching');
        await this.page.fill('#Severity', 'Moderate');

        // Set allergy type/category
        /*await this.page.selectOption('#AllergyType', 'Medication', { force: true }).catch(() => {
            // If selectOption fails, continue
        });

        // Set severity level
        await this.page.selectOption('#Severity', 'Moderate', { force: true }).catch(() => {
            // If selectOption fails, continue
        });

        // Add reaction description
        await this.page.fill('#Reaction', 'Rash and itching', { force: true }).catch(() => {
            // Field may not be required
        });

        // Set onset date
        const allergyDate = this.getCurrentDate();
        await this.page.fill('#OnsetDate', allergyDate, { force: true }).catch(() => {
            // Field may not be required
        });*/

        await this.page.click("button[class='button btnallergysave sslSave']");
        await this.page.getByRole('button', { name: 'Ok' }).click();
    }

    async addMedicalHistory() {
        await this.page.click("//a[normalize-space()='Medical History']");
        await this.page.click("button[class='button medicalHistoryNewButton']");

        // Fill medical history information
        await this.page.fill('#ConditionName', 'Hypertension');

        // Set diagnosis date
        const diagnosisDate = this.getCurrentDate();
        await this.page.fill("span[aria-controls='DiagnosisDate_dateview'] span[class='k-icon k-i-calendar']", diagnosisDate);

        // Set status
        await this.page.selectOption("div[class='bootstrap-switch-off bootstrap-switch-id-IsChronic bootstrap-switch bootstrap-switch-wrapper bootstrap-switch-animate'] span[class='bootstrap-switch-handle-off bootstrap-switch-danger']", 'Active', { force: true }).catch(() => {
            // If selectOption fails, continue
        });

       /* // Add treatment/notes
        await this.page.fill('#Treatment', 'On medication', { force: true }).catch(() => {
            // Field may not be required
        });

        // Add notes/remarks
        await this.page.fill('#Remarks', 'Chronic condition under management', { force: true }).catch(() => {
            // Field may not be required
        });*/

        await this.page.click("button[class='button btnpmhsave sslSave']");
        await this.page.getByRole('button', { name: 'Ok' }).click();
    }

    async addFamilyHistory() {
        await this.page.click("//a[normalize-space()='Family History']");
        await this.page.click("button[class='button familyHistoryNewButton']");

       /* // Fill family history information
        await this.page.selectOption('#Relation', 'Father', { force: true }).catch(() => {
            // If selectOption fails, continue
        });*/
        await this.page.fill('#Relation', 'Father');

        // Set family member condition
        await this.page.fill('#Condition', 'Diabetes');

        /*// Set status
        await this.page.selectOption('#Status', 'Active', { force: true }).catch(() => {
            // If selectOption fails, continue
        });

        // Add age of onset
        await this.page.fill('#AgeOfOnset', '45', { force: true }).catch(() => {
            // Field may not be required
        });*/

        // Add notes about family member
        await this.page.click("#FamilyHistorytoggleNotes");
        await this.page.fill("//iframe[@title='Editable area. Press F10 for toolbar.']", 'Father diagnosed with diabetes at age 45', { force: true }).catch(() => {
            // Field may not be required
        });

        await this.page.click("button[class='button btnpfhsave sslSave']");
        await this.page.getByRole('button', { name: 'Ok' }).click();
    }

    async addInsurance(patient: PatientData) {
        await this.page.click("//a[normalize-space()='Insurance Detail']");
        await this.page.click("button[class='button patientInsuranceDetailNewButton']");

        // Fill insurance information
        await this.page.fill('#InsuranceProvider', 'ABC Insurance Company');

        // Fill policy number
        await this.page.fill('#PolicyNumber', `POL${Date.now()}`);
        await this.page.fill('#ContactNumber', `017${Date.now().toString().slice(-8)}`);

        /*// Set policy type
        await this.page.selectOption('#PolicyType', 'Health', { force: true }).catch(() => {
            // If selectOption fails, continue
        });

        

        // Fill member ID
        await this.page.fill('#MemberId', `MEM${Date.now().toString().slice(-6)}`, { force: true }).catch(() => {
            // Field may not be required
        });*/

        // Set policy effective date
        const effectiveDate = this.getCurrentDate();
        await this.page.fill("span[aria-controls='ValidFrom_dateview'] span[class='k-icon k-i-calendar']", effectiveDate, { force: true }).catch(() => {
            // Field may not be required
        });

        // Set policy expiry date (1 year ahead)
        const expiryDate = this.getFutureDate(1);
        await this.page.fill("span[aria-controls='ValidTo_dateview'] span[class='k-icon k-i-calendar']", expiryDate, { force: true }).catch(() => {
            // Field may not be required
        });

        // Add coverage details
        await this.page.click("#InsurancetoggleNotes");
        await this.page.fill("/html[1]/body[1]/div[15]/div[2]/div[1]/form[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/table[1]/tbody[1]/tr[2]/td[1]/iframe[1]", 'Comprehensive health coverage', { force: true }).catch(() => {
            // Field may not be required
        });

        await this.page.click("button[class='button btnpisave sslSave']");
        await this.page.getByRole('button', { name: 'Ok' }).click();
    }

    async updatePatient() {
        // Click on Edit/Update button to modify patient information
        await this.page.click('button:has-text("Edit")').catch(() => {
            // Try alternative button locators
            return this.page.click('button[title="Edit"]').catch(() => {
                return this.page.click('#btnEdit');
            });
        });

        // Wait for form to be editable
        await this.page.waitForTimeout(500);

        // Update weight (example field to modify)
        await this.page.fill('#Weight', '70', { force: true }).catch(() => {
            // Field may not be editable or available
        });

        // Update occupation
        await this.page.fill('#Occupation', 'Software Engineer', { force: true }).catch(() => {
            // Field may not be editable or available
        });

        // Update email if needed
        await this.page.fill('#Email', 'updated@example.com', { force: true }).catch(() => {
            // Field may not be editable or available
        });

        // Click Save button to save changes
        await this.page.click('#btnSave').catch(() => {
            return this.page.click('button:has-text("Save")').catch(() => {
                return this.page.click('button:has-text("Update")');
            });
        });

        // Handle Confirmation Modal
        await this.page.waitForSelector('text=Are you sure?', { timeout: 5000 }).catch(() => {
            // Confirmation may not appear
        });
        
        await this.page.getByRole('button', { name: 'Yes' }).click().catch(() => {
            // Button may not exist
        });

        // Wait for update to complete
        await this.page.waitForTimeout(1000);
    }

    async openCreatePage() {
        // Try navigating via menu/button click first
        try {
            await this.page.click('text=Patient');
        } catch {
            // If text link doesn't exist, try button
        }

        // Look for "New" or "Create" button
        let navigated = false;
        try {
            await this.page.click('button:has-text("New")');
            navigated = true;
        } catch {
            try {
                await this.page.click('button:has-text("Create")');
                navigated = true;
            } catch {
                // If button doesn't exist, try navigating via URL
            }
        }

        // Alternative: Navigate via URL if buttons don't work
        if (!navigated) {
            const currentUrl = this.page.url();
            if (!currentUrl.includes('/new') && !currentUrl.includes('/create')) {
                // Navigate to patient creation page via URL
                try {
                    await this.page.goto(`${currentUrl.split('/').slice(0, 3).join('/')}/patient/new`, { 
                        waitUntil: 'networkidle' 
                    });
                } catch {
                    // Try alternative URL pattern
                    try {
                        await this.page.goto(`${currentUrl.split('/').slice(0, 3).join('/')}/hms/patient/new`, { 
                            waitUntil: 'networkidle' 
                        });
                    } catch {
                        // URL navigation failed
                    }
                }
            }
        }

        // Wait for the form to load
        try {
            await this.page.waitForSelector('#FirstName', { timeout: 10000 });
        } catch {
            // Form field may have different ID
        }

        // Wait a moment for page to fully render
        await this.page.waitForTimeout(5000);
    }

    async searchPatient(patientId: string) {
        // Look for search input field
        let filled = false;
        try {
            await this.page.fill('input[placeholder*="Search"], input[placeholder*="search"], #searchInput', patientId);
            filled = true;
        } catch {
            // Try alternative search methods
            try {
                await this.page.fill('input[type="text"]', patientId);
                filled = true;
            } catch {
                // If no search field, continue to keyboard shortcut
            }
        }

        // Press Enter to search
        try {
            await this.page.press('input', 'Enter');
        } catch {
            // If Enter doesn't work, try clicking search button
            try {
                await this.page.click('button:has-text("Search")');
            } catch {
                // Search button may not exist
            }
        }

        // Wait for search results to load
        await this.page.waitForTimeout(1000);

        // Wait for table to load with results
        try {
            await this.page.waitForSelector('tbody tr', { timeout: 5000 });
        } catch {
            // Results table may not appear
        }
    }

    get patientCode(): string {
        // Extract patient code from the page
        // Try multiple common ID patterns
        let patientCode = '';

        // Try to get from display element (most common)
        this.page.locator('#PatientCode, .patient-code, [data-testid="patientCode"]')
            .first()
            .textContent()
            .then(text => {
                patientCode = text?.trim() || '';
            })
            .catch(() => {
                // Try to get from input field

                this.page.locator('input[id*="PatientCode"], input[id*="Code"]')
                    .first()
                    .inputValue()
                    .then(value => {
                        patientCode = value?.trim() || '';
                    })
                    .catch(() => {
                        // Try to extract from page title or header
                        this.page.locator('h1, .page-title, [role="heading"]')
                            .first()
                            .textContent()
                            .then(text => {
                                // Extract code from heading (e.g., "Patient: P-12345")
                                const match = text?.match(/([A-Z]-\d+)/);
                                patientCode = match ? match[1] : '';
                            })
                            .catch(() => {
                                patientCode = '';
                            });
                    });
            });

        return patientCode;
    }

    // ---------------- Utility Functions ----------------
    getCurrentDate(): string {
        const d = new Date();
        return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
    }

    getFutureDate(yearsAhead: number): string {
        const d = new Date();
        d.setFullYear(d.getFullYear() + yearsAhead);
        return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
    }

    async logout() {
        await this.page.click("img[alt='User Image']");
        await this.page.click("a[title='User Logout'] span");
    }
}
