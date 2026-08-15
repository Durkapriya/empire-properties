import axios from 'axios';

// Separate plain axios instance (no auth token attached) for the
// public, no-login customer-facing site.
const publicClient = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

export const publicService = {
  listProperties: (filters = {}) => publicClient.get('/public/properties', { params: filters }).then((r) => r.data),
  getProperty: (id) => publicClient.get(`/public/properties/${id}`).then((r) => r.data),
  getCompany: () => publicClient.get('/public/company').then((r) => r.data),
};
