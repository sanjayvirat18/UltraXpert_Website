import { getApiUrl, getHeaders } from './config';

export const notificationService = {
    getNotifications: async () => {
        const response = await fetch(getApiUrl('/notifications/'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch notifications');
        }

        return await response.json();
    },

    markAllRead: async () => {
        const response = await fetch(getApiUrl('/notifications/read-all'), {
            method: 'PATCH',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to mark all read');
        }

        return await response.json();
    },

    clearAll: async () => {
        const response = await fetch(getApiUrl('/notifications/clear-all'), {
            method: 'DELETE',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to clear notifications');
        }

        return await response.json();
    }
};
