import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TeacherSection from '../components/TeacherSection';
import { teacherMaterials } from '../data/mockData';

const CoursePage = () => {
  const { courseCode } = useParams();
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState(null);

  useEffect(() => {
    // In a real app, fetch course data based on courseCode
    setCourseData({
      code: courseCode,
      name: courseCode === 'CS-301' ? 'Object Oriented Programming' : 
            courseCode === 'CS-302' ? 'Database Systems' : 'Unknown Course',
      department: 'Computer Science',
      year: 3,
      totalMaterials: 23,
      totalDownloads: 2458,
      teacherCount: 2
    });
  }, [courseCode]);

  const handleDownload = (material) => {
    alert(`Downloading: ${material.title}`);
  };

  if (!courseData) return <div>Loading...</div>;

  return (
    <>
      <div className="breadcrumb">
        <a href="/"><i className="fas fa-home"></i> Home</a>
        <span className="separator">/</span>
        <a href="#" onClick={() => navigate('/browse')}>School of Engineering</a>
        <span className="separator">/</span>
        <a href="#" onClick={() => navigate('/browse')}>Computer Science</a>
        <span className="separator">/</span>
        <a href="#" onClick={() => navigate('/browse')}>Year 3</a>
        <span className="separator">/</span>
        <span>{courseCode}</span>
      </div>
      
      <div id="courseHeader">
        <div className="hero" style={{padding: '20px', marginBottom: '30px'}}>
          <h2>{courseCode}: {courseData.name}</h2>
          <p>Department: {courseData.department} | Year: {courseData.year}</p>
          <div className="stats" style={{background: 'none', padding: '0'}}>
            <div><span className="highlight">{courseData.totalMaterials}</span> PDF Materials</div>
            <div><span className="highlight">{courseData.totalDownloads}</span> Total Downloads</div>
            <div><span className="highlight">{courseData.teacherCount}</span> Teachers</div>
          </div>
        </div>
      </div>
      
      <div id="teacherMaterials">
        {Object.entries(teacherMaterials).map(([teacher, courses]) => {
          const teacherCourses = courses.filter(c => c.course === courseCode);
          if (teacherCourses.length > 0) {
            return (
              <TeacherSection 
                key={teacher}
                teacher={teacher}
                courses={teacherCourses}
                onDownload={handleDownload}
              />
            );
          }
          return null;
        })}
      </div>
    </>
  );
};

export default CoursePage;