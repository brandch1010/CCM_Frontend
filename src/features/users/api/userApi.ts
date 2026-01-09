// src/api/userApi.ts
import api from '../../../api/axios';

export const userApi = {
  getAll: async (filters: { role?: string; is_active?: boolean; search?: string } = {}) => {
    const params = new URLSearchParams();
    if (filters.role) params.append('role', filters.role);
    if (filters.is_active !== undefined) params.append('is_active', String(filters.is_active));
    if (filters.search) params.append('search', filters.search);

    const response = await api.get(`/users${params.toString() ? '?' + params.toString() : ''}`);
    return response.data;
  },

  getById: async (id: number | string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  create: async (userData: any) => {
    const response = await api.post('/users', userData);
    return response.data;
  },

  update: async (id: number | string, userData: any) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  deactivate: async (id: number | string) => {
    const response = await api.patch(`/users/${id}/deactivate`);
    return response.data;
  },

  activate: async (id: number | string) => {
    const response = await api.patch(`/users/${id}/activate`);
    return response.data;
  },

  delete: async (id: number | string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};