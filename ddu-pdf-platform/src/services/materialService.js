// frontend/src/services/materialService.js - Using Fetch API
import api from './api';

export const materialService = {
  // Get all materials
  getAll: async (filters = {}) => {
    return api.get('/materials', filters);
  },

  // Get material by ID
  getById: async (id) => {
    return api.get(`/materials/${id}`);
  },

  // Get materials by course
  getByCourse: async (courseCode) => {
    return api.get(`/materials/course/${courseCode}`);
  },

  // Upload material
  upload: async (formData) => {
    const url = `${process.env.REACT_APP_API_URL}/materials`;
    const token = localStorage.getItem('token');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    return response.json();
  },

  // Download material
  download: async (id) => {
    const url = `${process.env.REACT_APP_API_URL}/materials/${id}/download`;
    const token = localStorage.getItem('token');
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Download failed');
    }
    
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `material-${id}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    return blob;
  }
};