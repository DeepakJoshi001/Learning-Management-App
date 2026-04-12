import { apiClient } from './axios';

export const authApi = {
  register: async (data: any) => {
    const response = await apiClient.post('/api/v1/users/register', data);
    return response.data;
  },
  login: async (data: any) => {
    const response = await apiClient.post('/api/v1/users/login', data);
    return response.data;
  },
  logout: async () => {
    const response = await apiClient.post('/api/v1/users/logout');
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await apiClient.get('/api/v1/users/current-user');
    return response.data;
  }
};
