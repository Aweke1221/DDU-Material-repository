import React, { useState } from 'react';
import MaterialCard from '../components/MaterialCard';
import { materials } from '../data/mockData';

const BrowsePage = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');

  const handleDownload = (material) => {
    alert(`Downloading: ${material.title}`);
  };

  const filteredAndSortedMaterials = () => {
    let filtered = [...materials];
    
    // Apply filter
    if (filter === 'current') {
      // Filter for current semester (simplified)
      filtered = filtered.slice(0, 4);
    } else if (filter === 'popular') {
      filtered.sort((a, b) => b.downloads - a.downloads);
    }
    
    // Apply sort
    if (sortBy === 'popular') {
      filtered.sort((a, b) => b.downloads - a.downloads);
    } else if (sortBy === 'alphabetical') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'teacher') {
      filtered.sort((a, b) => a.teacher.localeCompare(b.teacher));
    }
    
    return filtered;
  };

  return (
    <>
      <div className="breadcrumb">
        <a href="/"><i className="fas fa-home"></i> Home</a>
        <span className="separator">/</span>
        <span>Browse All Materials</span>
      </div>
      
      <h2 className="section-title">Browse All Materials</h2>
      
      <div className="controls">
        <div className="filter-options">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'current' ? 'active' : ''}`}
            onClick={() => setFilter('current')}
          >
            Current Semester
          </button>
          <button 
            className={`filter-btn ${filter === 'popular' ? 'active' : ''}`}
            onClick={() => setFilter('popular')}
          >
            Most Downloaded
          </button>
        </div>
        
        <div className="sort-options">
          <span>Sort by:</span>
          <select 
            className="sort-select" 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recent">Recent</option>
            <option value="popular">Popular</option>
            <option value="alphabetical">A-Z</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>
        
        <div className="view-options">
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <i className="fas fa-th-large"></i>
          </button>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <i className="fas fa-list"></i>
          </button>
        </div>
      </div>
      
      <div className={`materials-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
        {filteredAndSortedMaterials().map(material => (
          <MaterialCard 
            key={material.id} 
            material={material} 
            onDownload={handleDownload}
            showDetails={true}
          />
        ))}
      </div>
    </>
  );
};

export default BrowsePage;