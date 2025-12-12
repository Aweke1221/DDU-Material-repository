// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import SchoolCard from '../components/SchoolCard';
import MaterialCard from '../components/MaterialCard';
import { materialService } from '../services/materialService';

const HomePage = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentMaterials, setRecentMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  const schools = [
    { id: 1, name: "School of Engineering & Technology", icon: "fas fa-cogs", materials: 540, courses: 18, color: "#0056b3" },
    { id: 2, name: "School of Health Sciences", icon: "fas fa-user-md", materials: 320, courses: 12, color: "#28a745" },
    { id: 3, name: "School of Business & Economics", icon: "fas fa-chart-line", materials: 280, courses: 10, color: "#ffc107" },
    { id: 4, name: "School of Natural Sciences", icon: "fas fa-flask", materials: 210, courses: 8, color: "#17a2b8" },
  ];

  useEffect(() => {
    fetchRecentMaterials();
  }, []);

  const fetchRecentMaterials = async () => {
    try {
      // Mock data since backend might not be ready
      const mockMaterials = [
        {
          _id: '1',
          title: 'OOP Week 1 Lecture Notes',
          description: 'Introduction to Object Oriented Programming',
          course: { code: 'CS-301', name: 'Object Oriented Programming' },
          teacher: { name: 'Dr. Ahmed Mohammed' },
          uploadedAt: new Date().toISOString(),
          fileSize: 4500000,
          pages: 45,
          downloads: 210,
          chapter: 'Chapter 1: Introduction'
        },
        {
          _id: '2',
          title: 'Data Structures Exercises',
          description: 'Practice problems for Data Structures',
          course: { code: 'CS-201', name: 'Data Structures & Algorithms' },
          teacher: { name: 'Prof. Sara Yusuf' },
          uploadedAt: new Date().toISOString(),
          fileSize: 2100000,
          pages: 28,
          downloads: 187,
          chapter: 'Chapter 3: Linked Lists'
        }
      ];
      setRecentMaterials(mockMaterials);
    } catch (error) {
      console.error('Error fetching materials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onNavigate('browse');
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Access Learning Materials Anytime, Anywhere</h1>
          <p className="hero-subtitle">
            Browse thousands of course materials, lecture notes, and study resources organized by school, department, and course.
          </p>
          
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search for courses, materials, or teachers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
              <i className="fas fa-search"></i>
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">1,240+</span>
              <span className="stat-label">PDF Materials</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">85+</span>
              <span className="stat-label">Active Teachers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">42</span>
              <span className="stat-label">Courses</span>
            </div>
          </div>
        </div>
      </section>

      <section className="schools-section">
        <h2 className="section-title">Browse by School</h2>
        <div className="schools-grid">
          {schools.map(school => (
            <SchoolCard 
              key={school.id} 
              school={school}
              onClick={() => onNavigate('browse')}
            />
          ))}
        </div>
      </section>

      <section className="materials-section">
        <h2 className="section-title">Recently Added Materials</h2>
        {loading ? (
          <div className="loading">Loading materials...</div>
        ) : recentMaterials.length > 0 ? (
          <div className="materials-grid">
            {recentMaterials.map(material => (
              <MaterialCard key={material._id} material={material} />
            ))}
          </div>
        ) : (
          <div className="no-materials">
            <i className="fas fa-file-pdf"></i>
            <p>No materials available yet. Be the first to upload!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;