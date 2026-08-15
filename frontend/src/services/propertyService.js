import apiClient from './apiClient';

export const propertyService = {
  list: (filters = {}) => apiClient.get('/properties', { params: filters }).then((r) => r.data),
  get: (id) => apiClient.get(`/properties/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post('/properties', payload).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/properties/${id}`, payload).then((r) => r.data),
  remove: (id) => apiClient.delete(`/properties/${id}`).then((r) => r.data),
};
