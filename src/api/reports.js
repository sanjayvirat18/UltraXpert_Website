import { getApiUrl, getHeaders } from './config';

export const reportService = {
    getReports: async () => {
        const response = await fetch(getApiUrl('/reports/'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch reports');
        }

        return await response.json();
    },

    getAnalytics: async () => {
        const response = await fetch(getApiUrl('/scans/analytics'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch analytics');
        }

        return await response.json();
    },

    createReport: async (reportData) => {
        const response = await fetch(getApiUrl('/reports/'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(reportData),
        });

        if (!response.ok) {
            throw new Error('Failed to create report');
        }

        return await response.json();
    },

    uploadScan: async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const token = localStorage.getItem('token');
        const response = await fetch(getApiUrl('/scans/upload'), {
            method: 'POST',
            headers: {
                ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            },
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Failed to upload scan');
        }

        return await response.json();
    },

    enhanceScan: async (enhancementData) => {
        const response = await fetch(getApiUrl('/scans/enhance'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(enhancementData),
        });

        if (!response.ok) {
            throw new Error('Failed to enhance scan');
        }

        return await response.json();
    },

    manualEnhanceScan: async (manualData) => {
        const response = await fetch(getApiUrl('/scans/manual_enhance'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(manualData),
        });

        if (!response.ok) {
            throw new Error('Failed to manually enhance scan');
        }

        return await response.json();
    }
};
