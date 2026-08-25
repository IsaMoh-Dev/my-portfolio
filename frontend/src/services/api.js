import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Public
export const getProfile = () => api.get('/profile');
export const getProjects = () => api.get('/projects');
export const getSkills = () => api.get('/skills');
export const submitContact = (data) => api.post('/contact', data);

// Admin auth
export const adminLogin = (data) => api.post('/admin/login', data);
export const adminVerify = () => api.get('/admin/verify');

// Admin CRUD
export const updateProfile = (data) => api.put('/admin/profile', data);
export const createSkill = (data) => api.post('/admin/skills', data);
export const updateSkill = (id, data) => api.put(`/admin/skills/${id}`, data);
export const deleteSkill = (id) => api.delete(`/admin/skills/${id}`);
export const createProject = (data) => api.post('/admin/projects', data);
export const updateProject = (id, data) => api.put(`/admin/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/admin/projects/${id}`);
export const getContacts = () => api.get('/admin/contacts');
export const markContactRead = (id) => api.patch(`/admin/contacts/${id}/read`);
export const deleteContact = (id) => api.delete(`/admin/contacts/${id}`);

export default api;
