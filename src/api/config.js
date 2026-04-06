export const BASE_URL = 'http://localhost:8000';
// export const BASE_URL = 'http://10.140.228.10:8000'; // Mobile IP
const API_BASE_URL = `${BASE_URL}/api/v1`;

export const getApiUrl = (endpoint) => `${API_BASE_URL}${endpoint}`;

export const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
};
