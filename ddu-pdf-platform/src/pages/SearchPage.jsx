import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { materials } from '../data/mockData';

const SearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') || 'OOP';
    setSearchQuery(query);
    performSearch(query);
  }, [location]);

  const performSearch = (query) => {
    const filtered = materials.filter(material => 
      material.title.toLowerCase().includes(query.toLowerCase()) ||
      material.course.toLowerCase().includes(query.toLowerCase()) ||
      material.teacher.toLowerCase().includes(query.toLowerCase()) ||
      material.chapter.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (searchQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
        performSearch(searchQuery);
      }
    }
  };

  const handleDownload = (material) => {
    alert(`Downloading: ${material.title}`);
  };

  const groupByCourse = () => {
    const grouped = {};
    results.forEach(material => {
      if (!grouped[material.course]) {
        grouped[material.course] = [];
      }
      grouped[material.course].push(material);
    });
    return grouped;
  };

  const groupByTeacher = () => {
    const grouped = {};
    results.forEach(material => {
      if (!grouped[material.teacher]) {
        grouped[material.teacher] = [];
      }
      grouped[material.teacher].push(material);
    });
    return grouped;
  };

  return (
    <>
      <div className="breadcrumb">
        <a href="/"><i className="fas fa-home"></i> Home</a>
        <span className="separator">/</span>
        <span>Search Results</span>
      </div>
      
      <h2 className="section-title">Search Results for "<span id="searchQuery">{searchQuery}</span>"</h2>
      
      <div className="search-container mb-3">
        <input 
          type="text" 
          className="search-box" 
          id="searchInput" 
          placeholder="Search for courses, materials, or teachers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleSearch}
        />
        <button className="search-btn" id="searchButton" onClick={handleSearch}>
          <i className="fas fa-search"></i>
        </button>
      </div>
      
      <div className="controls">
        <div className="filter-options">
          <span>Filter by:</span>
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'course' ? 'active' : ''}`}
            onClick={() => setFilter('course')}
          >
            Courses
          </button>
          <button 
            className={`filter-btn ${filter === 'teacher' ? 'active' : ''}`}
            onClick={() => setFilter('teacher')}
          >
            Teachers
          </button>
        </div>
      </div>
      
      <div id="searchResults">
        {results.length === 0 ? (
          <p style={{textAlign: 'center', padding: '40px', color: '#666'}}>
            No materials found for your search. Try different keywords.
          </p>
        ) : (
          <>
            {filter !== 'teacher' && (
              <>
                <h3 style={{marginBottom: '15px', color: 'var(--primary-color)'}}>By Course</h3>
                {Object.entries(groupByCourse()).map(([course, courseMaterials]) => (
                  <div className="teacher-section" key={course} style={{marginBottom: '20px'}}>
                    <div className="teacher-header">
                      <h3>{course}</h3>
                      <span>{courseMaterials.length} materials</span>
                    </div>
                    {courseMaterials.map(material => (
                      <div className="material-item" key={material.id}>
                        <div className="material-details">
                          <i className="fas fa-file-pdf material-icon"></i>
                          <div>
                            <h5>{material.title}</h5>
                            <p>{material.teacher} | {material.date} | {material.chapter}</p>
                          </div>
                        </div>
                        <div className="material-meta">
                          <span><i className="fas fa-download"></i> {material.downloads}</span>
                          <button 
                            className="download-btn"
                            onClick={() => handleDownload(material)}
                          >
                            <i className="fas fa-download"></i> Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </>
            )}
            
            {filter !== 'course' && (
              <>
                <h3 style={{marginBottom: '15px', color: 'var(--primary-color)'}}>By Teacher</h3>
                {Object.entries(groupByTeacher()).map(([teacher, teacherMaterials]) => (
                  <div className="teacher-section" key={teacher} style={{marginBottom: '20px'}}>
                    <div className="teacher-header">
                      <h3>{teacher}</h3>
                      <span>{teacherMaterials.length} materials</span>
                    </div>
                    {teacherMaterials.map(material => (
                      <div className="material-item" key={material.id}>
                        <div className="material-details">
                          <i className="fas fa-file-pdf material-icon"></i>
                          <div>
                            <h5>{material.title}</h5>
                            <p>{material.course} | {material.date} | {material.chapter}</p>
                          </div>
                        </div>
                        <div className="material-meta">
                          <span><i className="fas fa-download"></i> {material.downloads}</span>
                          <button 
                            className="download-btn"
                            onClick={() => handleDownload(material)}
                          >
                            <i className="fas fa-download"></i> Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default SearchPage;