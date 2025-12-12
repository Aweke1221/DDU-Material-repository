import React from 'react';
import ChapterSection from './ChapterSection';

const TeacherSection = ({ teacher, courses, onDownload }) => {
  const totalMaterials = courses.reduce((total, course) => 
    total + course.chapters.reduce((sum, chapter) => sum + chapter.materials.length, 0), 0);

  return (
    <div className="teacher-section">
      <div className="teacher-header">
        <div className="teacher-name">
          <div className="teacher-avatar">
            {teacher.split(' ').map(name => name[0]).join('')}
          </div>
          <div>
            <h3>{teacher}</h3>
            <p>{courses.length} course(s), {totalMaterials} materials</p>
          </div>
        </div>
        <div>
          <button className="btn btn-primary">Contact Teacher</button>
        </div>
      </div>
      
      {courses.map((course, index) => (
        <div key={index}>
          <div className="chapter-section">
            <h4 className="chapter-title">
              <i className="fas fa-book"></i> {course.course}: {course.courseName}
            </h4>
            {course.chapters.map((chapter, idx) => (
              <ChapterSection 
                key={idx} 
                chapter={chapter} 
                onDownload={onDownload}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeacherSection;