import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SchoolCard.css';

const SchoolCard = ({ school, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(school);
    } else {
      // Navigate to school's materials
      navigate(`/browse?school=${encodeURIComponent(school.name)}`);
    }
  };

  return (
    <div className="school-card" onClick={handleClick}>
      <div className="school-icon" style={{ backgroundColor: school.color }}>
        <i className={school.icon}></i>
      </div>
      <div className="school-content">
        <h3 className="school-name">{school.name}</h3>
        <p className="school-description">
          Access {school.materials} materials across {school.courses} courses
        </p>
        <div className="school-stats">
          <div className="stat">
            <i className="fas fa-file-pdf"></i>
            <span>{school.materials} PDFs</span>
          </div>
          <div className="stat">
            <i className="fas fa-book"></i>
            <span>{school.courses} Courses</span>
          </div>
        </div>
        <button className="btn btn-outline school-btn">
          Browse Materials <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default SchoolCard;