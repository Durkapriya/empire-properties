import apiClient from './apiClient';

export const employeeService = {
  list: () => apiClient.get('/employees').then((r) => r.data),
  get: (id) => apiClient.get(`/employees/${id}`).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/employees/${id}`, payload).then((r) => r.data),
  deactivate: (id) => apiClient.delete(`/employees/${id}`).then((r) => r.data),
};
