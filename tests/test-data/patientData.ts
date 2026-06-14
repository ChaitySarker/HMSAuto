export interface PatientData {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    gender: string;
    dateOfBirth: string;
    bloodGroup: string;
    maritalStatus: string;
    email: string;
    occupation: string;
    height: string;
    weight: string;
    passportNumber?: string;
    nationalId?: string;
    deceasedDate?: string;

    documentNumber?: string;
    documentType?: string;
    issueDate?: string;
    expiryDate?: string;
    attachment?: string;

    addressType?: string;
    addressLine1?: string;
    addressLine2?: string;
    country?: string;
    state?: string;
    city?: string;
    postalCode?: string;
    // Add relationship for Contact form
    relationship?: string;
     // ...existing fields
    visitType?: string;
    referredByDoctor?: string;
    symptoms?: string;
    diagnosis?: string;
    treatment?: string;
    notes?: string;
}

export function generatePatient(): PatientData {
    const timestamp = Date.now();

    return {
        firstName: `Auto_${timestamp}`,
        lastName: 'Patient',
        phoneNumber: `017${timestamp.toString().slice(-8)}`,
        gender: 'Male',
        dateOfBirth: '01/01/1995',
        bloodGroup: 'A+',
        maritalStatus: 'Single',
        email: `auto${timestamp}@gmail.com`,
        occupation: 'Engineer',
        height: '170',
        weight: '65',
        passportNumber: '1234567890',
        nationalId: '1987654321',
        deceasedDate: '',

        documentNumber: `${timestamp}`,
        documentType: 'Passport',
        issueDate: new Date().toLocaleDateString(),
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 5)).toLocaleDateString(),
        attachment: 'tests/test-data/sample.pdf',

        addressType: 'Permanent',
        addressLine1: 'Dhaka',
        addressLine2: '',
        country: 'Bangladesh',
        state: 'Dhaka',
        city: 'Dhaka',
        postalCode: '1207',

        // Default relationship value
        relationship: 'Father',
        visitType: 'General',
        referredByDoctor: 'Dr. Smith',
        symptoms: 'Headache, Fever',
        diagnosis: 'Common Cold',
        treatment: 'Rest, Hydration',
        notes: 'Patient advised to follow up in 3 days'
    };
}