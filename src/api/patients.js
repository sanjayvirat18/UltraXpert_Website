import { getApiUrl, getHeaders } from './config';

export const patientService = {
    getPatients: async () => {
        const response = await fetch(getApiUrl('/patients/'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch patients');
        }

        return await response.json();
    },

    createPatient: async (patientData) => {
        const response = await fetch(getApiUrl('/patients/'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(patientData),
        });

        if (!response.ok) {
            throw new Error('Failed to create patient');
        }

        return await response.json();
    }
};
