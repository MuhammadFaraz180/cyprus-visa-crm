import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.startsWith('/admin/login') && !window.location.pathname.startsWith('/agent/login')) {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  loginAdmin: (data) => api.post('/auth/login', data),
  loginAgent: (data) => api.post('/auth/agent/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  logout: () => api.post('/auth/logout'),
};

// Leads API
export const leadsAPI = {
  create: (data) => api.post('/leads', data),
  getAll: (params) => api.get('/leads', { params }),
  getById: (id) => api.get(`/leads/${id}`),
  update: (id, data) => api.put(`/leads/${id}`, data),
  delete: (id) => api.delete(`/leads/${id}`),
  assign: (id, data) => api.put(`/leads/${id}/assign`, data),
  addNote: (id, data) => api.post(`/leads/${id}/notes`, data),
  export: (params) => api.get('/leads/export', { params, responseType: 'blob' }),
};

// Agents API
export const agentsAPI = {
  create: (data) => api.post('/agents', data),
  getAll: () => api.get('/agents'),
  getById: (id) => api.get(`/agents/${id}`),
  update: (id, data) => api.put(`/agents/${id}`, data),
  delete: (id) => api.delete(`/agents/${id}`),
  getMyLeads: (params) => api.get('/agents/my-leads', { params }),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard'),
};

// Blogs API
export const blogsAPI = {
  getPublished: (params) => api.get('/blogs/public', { params }),
  getBySlug: (slug) => api.get(`/blogs/public/${slug}`),
  getAll: (params) => api.get('/blogs', { params }),
  getById: (id) => api.get(`/blogs/${id}`),
  create: (data) => api.post('/blogs', data),
  update: (id, data) => api.put(`/blogs/${id}`, data),
  delete: (id) => api.delete(`/blogs/${id}`),
};

// Universities API
export const universitiesAPI = {
  getFeatured: () => api.get('/universities/featured'),
  getAll: (params) => api.get('/universities/all', { params }),
  getBySlug: (slug) => api.get(`/universities/public/${slug}`),
  getForAdmin: (params) => api.get('/universities', { params }),
  create: (data) => api.post('/universities', data),
  update: (id, data) => api.put(`/universities/${id}`, data),
  delete: (id) => api.delete(`/universities/${id}`),
};

// Testimonials API
export const testimonialsAPI = {
  getActive: () => api.get('/testimonials/public'),
  getAll: () => api.get('/testimonials'),
  create: (data) => api.post('/testimonials', data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  delete: (id) => api.delete(`/testimonials/${id}`),
};

// Contacts API
export const contactsAPI = {
  create: (data) => api.post('/contacts', data),
  getAll: () => api.get('/contacts'),
  markRead: (id) => api.put(`/contacts/${id}/read`),
  delete: (id) => api.delete(`/contacts/${id}`),
};

// Settings API
export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data),
};

// Follow-ups API
export const followUpsAPI = {
  create: (data) => api.post('/follow-ups', data),
  getAll: () => api.get('/follow-ups'),
  update: (id, data) => api.put(`/follow-ups/${id}`, data),
  delete: (id) => api.delete(`/follow-ups/${id}`),
};

// Appointments API
export const appointmentsAPI = {
  create: (data) => api.post('/appointments', data),
  getAll: () => api.get('/appointments'),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  delete: (id) => api.delete(`/appointments/${id}`),
};

export default api;
