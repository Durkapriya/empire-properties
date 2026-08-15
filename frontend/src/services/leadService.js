import apiClient from './apiClient';

export const leadService = {
  list: (filters = {}) => apiClient.get('/leads', { params: filters }).then((r) => r.data),
  get: (id) => apiClient.get(`/leads/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post('/leads', payload).then((r) => r.data),
  updateStatus: (id, status, note) => apiClient.put(`/leads/${id}/status`, { status, note }).then((r) => r.data),
  addFollowUp: (id, data) => apiClient.post(`/leads/${id}/follow-up`, data).then((r) => r.data),
};
