import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { materialService } from '../services/materialService';
import UploadForm from '../components/UploadForm';
import MaterialCard from '../components/MaterialCard';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [materials, setMaterials] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    downloads: 0,
    pending: 0,
    approved: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeacherMaterials();
  }, []);

  const fetchTeacherMaterials = async () => {
    try {
      setLoading(true);
      const response = await materialService.getByTeacher(user.id);
      setMaterials(response.data || []);
      
      // Calculate stats
      const total = response.data?.length || 0;
      const downloads = response.data?.reduce((sum, mat) => sum + (mat.downloads || 0), 0) || 0;
      const pending = response.data?.filter(mat => !mat.isApproved).length || 0;
      const approved = response.data?.filter(mat => mat.isApproved).length || 0;
      
      setStats({ total, downloads, pending, approved });
    } catch (error) {
      console.error('Error fetching materials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = (newMaterial) => {
    setMaterials(prev => [newMaterial, ...prev]);
    setStats(prev => ({
      ...prev,
      total: prev.total + 1,
      pending: prev.pending + 1
    }));
  };

  const handleDeleteMaterial = async (materialId) => {
    if (!window.confirm('Are you sure you want to delete this material?')) return;
    
    try {
      await materialService.delete(materialId);
      setMaterials(prev => prev.filter(mat => mat._id !== materialId));
      setStats(prev => ({
        ...prev,
        total: prev.total - 1
      }));
      alert('Material deleted successfully');
    } catch (error) {
      alert('Failed to delete material');
    }
  };

  const renderOverview = () => (
    <div className="dashboard-overview">
      <div className="welcome-section">
        <h2>Welcome, {user.title} {user.firstName} {user.lastName}</h2>
        <p>Manage your teaching materials and track student engagement.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">
            <i className="fas fa-file-pdf"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.total}</h3>
            <p>Total Materials</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon downloads">
            <i className="fas fa-download"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.downloads}</h3>
            <p>Total Downloads</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon approved">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.approved}</h3>
            <p>Approved</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.pending}</h3>
            <p>Pending Review</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => setActiveTab('upload')}
          >
            <i className="fas fa-upload"></i> Upload New Material
          </button>
          <button 
            className="btn btn-outline"
            onClick={() => setActiveTab('materials')}
          >
            <i className="fas fa-list"></i> View All Materials
          </button>
        </div>
      </div>
    </div>
  );

  const renderMaterials = () => (
    <div className="materials-management">
      <div className="section-header">
        <h2>My Materials ({materials.length})</h2>
        <div className="filter-controls">
          <select className="form-control">
            <option>All Materials</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>By Course</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading materials...</div>
      ) : materials.length > 0 ? (
        <div className="materials-list">
          {materials.map(material => (
            <div key={material._id} className="material-management-item">
              <div className="material-preview">
                <MaterialCard material={material} />
              </div>
              <div className="material-actions">
                <button 
                  className="btn btn-outline"
                  onClick={() => {/* Edit functionality */}}
                >
                  <i className="fas fa-edit"></i> Edit
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={() => handleDeleteMaterial(material._id)}
                >
                  <i className="fas fa-trash"></i> Delete
                </button>
                <div className="material-status">
                  <span className={`status-badge ${material.isApproved ? 'approved' : 'pending'}`}>
                    {material.isApproved ? 'Approved' : 'Pending Review'}
                  </span>
                  {!material.isApproved && (
                    <span className="status-note">
                      <i className="fas fa-info-circle"></i> Awaiting admin approval
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-materials">
          <i className="fas fa-file-pdf"></i>
          <h3>No materials uploaded yet</h3>
          <p>Start by uploading your first teaching material.</p>
          <button 
            className="btn btn-primary"
            onClick={() => setActiveTab('upload')}
          >
            <i className="fas fa-upload"></i> Upload First Material
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Department: {user.department || 'Not specified'}</p>
      </div>

      <div className="dashboard-tabs">
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-tachometer-alt"></i> Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            <i className="fas fa-upload"></i> Upload
          </button>
          <button 
            className={`tab-btn ${activeTab === 'materials' ? 'active' : ''}`}
            onClick={() => setActiveTab('materials')}
          >
            <i className="fas fa-file-pdf"></i> My Materials
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fas fa-chart-bar"></i> Analytics
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'upload' && (
            <UploadForm onUploadSuccess={handleUploadSuccess} />
          )}
          {activeTab === 'materials' && renderMaterials()}
          {activeTab === 'analytics' && (
            <div className="analytics-tab">
              <h2>Coming Soon</h2>
              <p>Detailed analytics will be available soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;