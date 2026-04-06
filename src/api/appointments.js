import { getApiUrl, getHeaders } from './config';

export const appointmentService = {
    getAppointments: async () => {
        const response = await fetch(getApiUrl('/appointments/'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch appointments');
        }

        return await response.json();
    },

    createAppointment: async (appointmentData) => {
        const response = await fetch(getApiUrl('/appointments/'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(appointmentData),
        });

        if (!response.ok) {
            throw new Error('Failed to create appointment');
        }

        return await response.json();
    }
};
