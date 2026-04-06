import { getApiUrl, getHeaders } from './config';

export const userService = {
    getMe: async () => {
        const response = await fetch(getApiUrl('/users/me'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user profile');
        }

        return await response.json();
    },

    updateMe: async (userData) => {
        const response = await fetch(getApiUrl('/users/me'), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            throw new Error('Failed to update profile');
        }

        return await response.json();
    },

    uploadImage: async (formData) => {
        const headers = getHeaders();
        // Browser automatically sets multi-part boundary if Content-Type is NOT set manually
        const { Authorization } = headers;
        
        const response = await fetch(getApiUrl('/users/me/image'), {
            method: 'POST',
            headers: { Authorization },
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Failed to upload image');
        }

        return await response.json();
    },

    deleteMe: async () => {
        const response = await fetch(getApiUrl('/users/me'), {
            method: 'DELETE',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to delete user');
        }

        return await response.json();
    }
};
