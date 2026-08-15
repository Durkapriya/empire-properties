import apiClient from './apiClient';

export const reportService = {
  revenue: () => apiClient.get('/reports/revenue').then((r) => r.data),
  leadConversion: () => apiClient.get('/reports/lead-conversion').then((r) => r.data),
  performance: (employeeId) => apiClient.get(`/reports/performance/${employeeId || ''}`).then((r) => r.data),
};
