import api from './api';

export const adminService = {
  // User Management
  getUsers: async (filters = {}) => {
    const response = await api.get('/admin/users', { params: filters });
    return response.data;
  },

  getPendingTeachers: async () => {
    const response = await api.get('/admin/users/pending-teachers');
    return response.data;
  },

  approveTeacher: async (userId) => {
    const response = await api.post(`/admin/users/${userId}/approve`);
    return response.data;
  },

  updateUserStatus: async (userId, data) => {
    const response = await api.patch(`/admin/users/${userId}/status`, data);
    return response.data;
  },

  // Material Management
  getPendingMaterials: async () => {
    const response = await api.get('/admin/materials/pending');
    return response.data;
  },

  approveMaterial: async (materialId) => {
    const response = await api.post(`/admin/materials/${materialId}/approve`);
    return response.data;
  },

  rejectMaterial: async (materialId, reason) => {
    const response = await api.post(`/admin/materials/${materialId}/reject`, { reason });
    return response.data;
  },

  // Statistics
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // Schools & Departments
  getSchools: async () => {
    const response = await api.get('/admin/schools');
    return response.data;
  },

  createSchool: async (data) => {
    const response = await api.post('/admin/schools', data);
    return response.data;
  },

  getDepartments: async (schoolId) => {
    const response = await api.get(`/admin/schools/${schoolId}/departments`);
    return response.data;
  },

  createDepartment: async (data) => {
    const response = await api.post('/admin/departments', data);
    return response.data;
  },

  // Courses
  getCourses: async (departmentId) => {
    const response = await api.get(`/admin/departments/${departmentId}/courses`);
    return response.data;
  },

  createCourse: async (data) => {
    const response = await api.post('/admin/courses', data);
    return response.data;
  }
};