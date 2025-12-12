// frontend/src/components/MaterialCard.jsx - Simplified version
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { materialService } from '../services/materialService';
import './MaterialCard.css';

const MaterialCard = ({ material, onDownload }) => {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async (e) => {
    e.stopPropagation();
    setDownloading(true);
    
    try {
      if (onDownload) {
        await onDownload(material);
      } else {
        await materialService.download(material._id);
        material.downloads += 1;
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download file. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCardClick = () => {
    navigate(`/course/${material.course.code}`);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="material-card" onClick={handleCardClick}>
      <div className="material-header">
        <div className="material-icon">
          <i className="fas fa-file-pdf"></i>
        </div>
        <div className="material-info">
          <h3 className="material-title">{material.title}</h3>
          <div className="material-meta">
            <span className="meta-item">
              <i className="fas fa-book"></i>
              {material.course.code} - {material.course.name}
            </span>
            <span className="meta-item">
              <i className="fas fa-user-graduate"></i>
              {material.teacher.name}
            </span>
          </div>
        </div>
      </div>

      <div className="material-body">
        {material.description && (
          <p className="material-description">{material.description}</p>
        )}
        
        <div className="material-details">
          <div className="detail-item">
            <i className="fas fa-calendar"></i>
            <span>{formatDate(material.uploadedAt)}</span>
          </div>
          <div className="detail-item">
            <i className="fas fa-file"></i>
            <span>{formatFileSize(material.fileSize)}</span>
          </div>
          {material.pages && (
            <div className="detail-item">
              <i className="fas fa-copy"></i>
              <span>{material.pages} pages</span>
            </div>
          )}
        </div>

        {material.chapter && (
          <div className="material-chapter">
            <i className="fas fa-bookmark"></i>
            <span>{material.chapter}</span>
          </div>
        )}
      </div>

      <div className="material-footer">
        <div className="download-stats">
          <i className="fas fa-download"></i>
          <span>{material.downloads} downloads</span>
        </div>
        <button 
          className={`btn btn-secondary ${downloading ? 'loading' : ''}`}
          onClick={handleDownload}
          disabled={downloading}
        >
          {downloading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Downloading...
            </>
          ) : (
            <>
              <i className="fas fa-download"></i>
              Download
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MaterialCard;