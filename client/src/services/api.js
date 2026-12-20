import axios from 'axios';

const API = axios.create({
    baseURL: (
        import.meta.env.VITE_API_URL ||
        (import.meta.env.DEV
            ? 'http://localhost:5000/api'
            : '/api')
    ).replace(/\/+$/, ''),

    timeout: 15000
});

// Create a new product search
export const submitSearch = async (formData, { signal } = {}) => {
    const response = await API.post('/search', formData, {
        signal,
        timeout: 45000
    });

    return response.data;
};

// Retrieve a search by ID
export const getSearchById = async (id, { signal } = {}) => {
    const response = await API.get(
        `/search/${encodeURIComponent(id)}`,
        { signal }
    );

    return response.data;
};

// Retrieve recent search history
export const getSearchHistory = async ({ signal } = {}) => {
    const response = await API.get('/search/history', {
        signal
    });

    return response.data;
};

// Generate user-friendly API error messages
export const getApiErrorMessage = (
    error,
    fallback = 'Something went wrong. Please try again.'
) => {
    if (
        error.code === 'ECONNABORTED' ||
        error.code === 'ETIMEDOUT'
    ) {
        return 'The request timed out. Please try again.';
    }

    if (!error.response && error.request) {
        return 'Unable to connect to the server. Please check your connection.';
    }

    const message = error.response?.data?.message;

    return typeof message === 'string' ? message : fallback;
};

export default API;