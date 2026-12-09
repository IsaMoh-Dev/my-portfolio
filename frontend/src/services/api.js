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

// Auto-logout on expired/invalid token
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Only clear token and redirect if we're inside the admin section
      if (window.location.pathname.startsWith('/admin') &&
          !window.location.pathname.endsWith('/login')) {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// ── Public ──────────────────────────────────────────────────────────────────
export const getProfile = () => api.get('/profile');
export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get(`/projects/${id}`);
export const getSkills = () => api.get('/skills');
export const getBlogPosts = (tag) =>
  api.get('/blog', { params: tag ? { tag } : {} });
export const getBlogPost = (slug) => api.get(`/blog/${slug}`);
export const getTestimonials = () => api.get('/testimonials');
export const getAchievements = () => api.get('/achievements');
export const getServices = () => api.get('/services');
export const submitContact = (data) => api.post('/contact', data);
export const recordVisit = () =>
  api.post('/analytics/visit').catch(() => {});

// ── Admin auth ──────────────────────────────────────────────────────────────
export const adminLogin = (data) => api.post('/admin/login', data);
export const adminVerify = () => api.get('/admin/verify');

// ── Admin stats & analytics ─────────────────────────────────────────────────
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminAnalytics = () => api.get('/admin/analytics');

// ── Admin: media upload ─────────────────────────────────────────────────────
export const uploadMedia = (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/admin/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: onProgress,
  });
};

// ── Admin: profile ──────────────────────────────────────────────────────────
export const updateProfile = (data) => api.put('/admin/profile', data);

// ── Admin: skills ────────────────────────────────────────────────────────────
export const createSkill = (data) => api.post('/admin/skills', data);
export const updateSkill = (id, data) => api.put(`/admin/skills/${id}`, data);
export const deleteSkill = (id) => api.delete(`/admin/skills/${id}`);

// ── Admin: projects ──────────────────────────────────────────────────────────
export const createProject = (data) => api.post('/admin/projects', data);
export const updateProject = (id, data) => api.put(`/admin/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/admin/projects/${id}`);

// ── Admin: blog ──────────────────────────────────────────────────────────────
export const getAdminPosts = () => api.get('/admin/blog');
export const getAdminPost = (id) => api.get(`/admin/blog/${id}`);
export const createPost = (data) => api.post('/admin/blog', data);
export const updatePost = (id, data) => api.put(`/admin/blog/${id}`, data);
export const deletePost = (id) => api.delete(`/admin/blog/${id}`);

// ── Admin: testimonials ───────────────────────────────────────────────────────
export const createTestimonial = (data) => api.post('/admin/testimonials', data);
export const updateTestimonial = (id, data) => api.put(`/admin/testimonials/${id}`, data);
export const deleteTestimonial = (id) => api.delete(`/admin/testimonials/${id}`);

// ── Admin: achievements ───────────────────────────────────────────────────────
export const createAchievement = (data) => api.post('/admin/achievements', data);
export const updateAchievement = (id, data) => api.put(`/admin/achievements/${id}`, data);
export const deleteAchievement = (id) => api.delete(`/admin/achievements/${id}`);

// ── Admin: services ───────────────────────────────────────────────────────────
export const createService = (data) => api.post('/admin/services', data);
export const updateService = (id, data) => api.put(`/admin/services/${id}`, data);
export const deleteService = (id) => api.delete(`/admin/services/${id}`);

// ── Admin: messages ───────────────────────────────────────────────────────────
export const getContacts = () => api.get('/admin/contacts');
export const markContactRead = (id) => api.patch(`/admin/contacts/${id}/read`);
export const deleteContact = (id) => api.delete(`/admin/contacts/${id}`);

export default api;
