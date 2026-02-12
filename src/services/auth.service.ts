import api from './api';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    username: string;
    role: 'customer' | 'model' | 'affiliate';
    tokens?: number;
    verified: boolean;
  };
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  role: 'customer' | 'model' | 'affiliate';
  dateOfBirth: string;
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const { data } = await api.post<LoginResponse>('/auth/login', { email, password });
      localStorage.setItem('authToken', data.token);
      return data;
    } catch (error: any) {
      // Mock login for development if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, using mock login');
        const mockData: LoginResponse = {
          token: 'mock-token-' + Date.now(),
          user: {
            id: 'mock-user-1',
            email: email,
            username: email.split('@')[0],
            role: 'customer',
            tokens: 100,
            verified: true,
          }
        };
        localStorage.setItem('authToken', mockData.token);
        return mockData;
      }
      throw error;
    }
  },

  async register(registerData: RegisterData): Promise<LoginResponse> {
    try {
      const { data } = await api.post<LoginResponse>('/auth/register', registerData);
      localStorage.setItem('authToken', data.token);
      return data;
    } catch (error: any) {
      // Mock registration for development if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, using mock registration');
        const mockData: LoginResponse = {
          token: 'mock-token-' + Date.now(),
          user: {
            id: 'mock-user-' + Date.now(),
            email: registerData.email,
            username: registerData.username,
            role: registerData.role,
            tokens: registerData.role === 'customer' ? 50 : 0,
            verified: true,
          }
        };
        localStorage.setItem('authToken', mockData.token);
        return mockData;
      }
      throw error;
    }
  },

  async getProfile() {
    try {
      const { data } = await api.get('/auth/profile');
      return data;
    } catch (error: any) {
      // Return mock user if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        const token = localStorage.getItem('authToken');
        if (token && token.startsWith('mock-token')) {
          return {
            id: 'mock-user-1',
            email: 'user@example.com',
            username: 'user',
            role: 'customer',
            tokens: 100,
            verified: true,
          };
        }
      }
      throw error;
    }
  },

  async verifyAge(dateOfBirth: string) {
    try {
      const { data } = await api.post('/auth/verify-age', { dateOfBirth });
      return data;
    } catch (error: any) {
      // Mock age verification
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        const birthDate = new Date(dateOfBirth);
        const age = (new Date().getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
        return { verified: age >= 18 };
      }
      throw error;
    }
  },

  logout() {
    localStorage.removeItem('authToken');
  },
};