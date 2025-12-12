import React from 'react';

const ChapterSection = ({ chapter, onDownload }) => {
  return (
    <div className="chapter-section">
      <h4 className="chapter-title">
        <i className="fas fa-folder-open"></i> {chapter.name}
      </h4>
      <div className="material-list">
        {chapter.materials.map((material) => (
          <div className="material-item" key={material.id}>
            <div className="material-details">
              <i className="fas fa-file-pdf material-icon"></i>
              <div>
                <h5>{material.title}</h5>
                <p>{material.size} | Uploaded: {material.date} | Pages: {material.pages}</p>
              </div>
            </div>
            <div className="material-meta">
              <span><i className="fas fa-download"></i> {material.downloads}</span>
              <button 
                className="download-btn"
                onClick={() => onDownload && onDownload(material)}
              >
                <i className="fas fa-download"></i> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChapterSection;