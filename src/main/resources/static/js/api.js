/**
 * API Configuration & HTTP Client
 * Base URL: http://api.bigsizefashion.local/api
 */
const API_BASE_URL = '/api';
const AUTH_TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_info';

/**
 * HTTP Client - Wrapper cho fetch API
 */
class ApiClient {
    static async get(endpoint) {
        return this._request(endpoint, 'GET');
    }

    static async post(endpoint, data) {
        return this._request(endpoint, 'POST', data);
    }

    static async put(endpoint, data) {
        return this._request(endpoint, 'PUT', data);
    }

    static async delete(endpoint) {
        return this._request(endpoint, 'DELETE');
    }

    static async _request(endpoint, method = 'GET', data = null) {
        const url = `${API_BASE_URL}${endpoint}`;
        
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        const token = this.getToken();
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            const responseData = await response.json();

            // Kiểm tra status HTTP + code từ backend (giữ logic chặt chẽ từ api.js 1)
            if (!response.ok) {
                const errorMsg = responseData.message || `HTTP Error: ${response.status}`;
                throw new Error(errorMsg);
            }

            if (responseData.code && responseData.code !== 'SUCCESS') {
                throw new Error(responseData.message || 'Request failed');
            }

            return responseData;
        } catch (error) {
            console.error(`API Error [${method} ${url}]:`, error);
            throw error;
        }
    }

    static getToken() {
        return localStorage.getItem(AUTH_TOKEN_KEY);
    }

    static setToken(token) {
        if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
    }

    static clearToken() {
        localStorage.removeItem(AUTH_TOKEN_KEY);
    }

    static setUser(user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }

    static getUser() {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    }

    static clearUser() {
        localStorage.removeItem(USER_KEY);
    }

    static logout() {
        this.clearToken();
        this.clearUser();
    }
}

/**
 * Auth API Endpoints (merge: giữ endpoint của api.js 1 + thêm Google + recaptchaToken)
 */
const authApi = {
    /**
     * POST /api/auth/customer/login
     * Body: { email, password, recaptchaToken? }
     */
    login: async (email, password, recaptchaToken = null) => {
        const body = { email, password };
        if (recaptchaToken) body.recaptchaToken = recaptchaToken;

        const response = await ApiClient.post('/auth/customer/login', body);
        
        if (response.data && response.data.token) {
            ApiClient.setToken(response.data.token);
            // Nếu backend trả luôn user info → lưu luôn
            if (response.data.user) {
                ApiClient.setUser(response.data.user);
            }
        }
        
        return response;
    },

    /**
     * POST /api/auth/customer/register
     * Body: { fullName, email, phoneNumber, password, recaptchaToken? }
     */
    register: async (fullName, email, phoneNumber, password, recaptchaToken = null) => {
        const body = { fullName, email, phoneNumber, password };
        if (recaptchaToken) body.recaptchaToken = recaptchaToken;

        const response = await ApiClient.post('/auth/customer/register', body);
        return response;
    },

    /**
     * POST /api/auth/google
     * Body: { credential, recaptchaToken? }
     * (dùng cho Google Sign-In / Sign-Up)
     */
    googleAuth: async (credential, recaptchaToken = null) => {
        const body = { credential };
        if (recaptchaToken) body.recaptchaToken = recaptchaToken;

        const response = await ApiClient.post('/auth/google', body);
        
        if (response.data && response.data.token) {
            ApiClient.setToken(response.data.token);
            if (response.data.user) {
                ApiClient.setUser(response.data.user);
            }
        }
        
        return response;
    },

    logout: () => {
        ApiClient.logout();
    },

    isAuthenticated: () => {
        return !!ApiClient.getToken();
    },

    getCurrentUser: () => {
        return ApiClient.getUser();
    }
};

/**
 * Product API Endpoints
 */
const productApi = {
    getAll: async () => {
        return ApiClient.get('/products');
    },

    getById: async (id) => {
        return ApiClient.get(`/products/${id}`);
    }
};

// Export
window.ApiClient = ApiClient;
window.authApi = authApi;
window.productApi = productApi;