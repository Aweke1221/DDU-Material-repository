import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { materialService } from '../services/materialService';
import './UploadForm.css';

const UploadForm = ({ onUploadSuccess }) => {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseCode: '',
    courseName: '',
    year: '',
    semester: 'Fall',
    academicYear: new Date().getFullYear(),
    chapter: '',
    topic: '',
    department: '',
    school: ''
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const departments = [
    { name: 'Computer Science', code: 'CS', school: 'Engineering' },
    { name: 'Electrical Engineering', code: 'EE', school: 'Engineering' },
    { name: 'Civil Engineering', code: 'CE', school: 'Engineering' },
    { name: 'Business Administration', code: 'BA', school: 'Business' },
    { name: 'Medicine', code: 'MED', school: 'Health Sciences' }
  ];

  const courses = {
    'CS': [
      { code: 'CS-101', name: 'Introduction to Programming', year: 1 },
      { code: 'CS-201', name: 'Data Structures', year: 2 },
      { code: 'CS-301', name: 'Object Oriented Programming', year: 3 },
      { code: 'CS-302', name: 'Database Systems', year: 3 }
    ],
    'EE': [
      { code: 'EE-101', name: 'Circuit Analysis', year: 1 },
      { code: 'EE-201', name: 'Electronics', year: 2 }
    ]
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-fill course name when course code changes
    if (name === 'courseCode') {
      const selectedCourse = Object.values(courses)
        .flat()
        .find(course => course.code === value);
      if (selectedCourse) {
        setFormData(prev => ({
          ...prev,
          courseName: selectedCourse.name,
          year: selectedCourse.year
        }));
      }
    }

    // Auto-fill school when department changes
    if (name === 'department') {
      const selectedDept = departments.find(dept => dept.name === value);
      if (selectedDept) {
        setFormData(prev => ({
          ...prev,
          school: selectedDept.school
        }));
      }
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    // Validate file
    if (selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are allowed');
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setError('File size must be less than 50MB');
      return;
    }

    setFile(selectedFile);
    setError('');

    // Auto-fill title from filename
    if (!formData.title) {
      const filename = selectedFile.name.replace(/\.[^/.]+$/, ""); // Remove extension
      setFormData(prev => ({
        ...prev,
        title: filename
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (!formData.title || !formData.courseCode || !formData.department) {
      setError('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('file', file);
      
      // Add all form data
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      // Add teacher info
      formDataToSend.append('teacherName', `${user.firstName} ${user.lastName}`);
      formDataToSend.append('teacherEmail', user.email);

      // Simulate progress (in real app, use axios progress event)
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to backend
      const response = await materialService.upload(formDataToSend);
      
      clearInterval(progressInterval);
      setProgress(100);

      // Reset form
      setFormData({
        title: '',
        description: '',
        courseCode: '',
        courseName: '',
        year: '',
        semester: 'Fall',
        academicYear: new Date().getFullYear(),
        chapter: '',
        topic: '',
        department: '',
        school: ''
      });
      setFile(null);

      // Show success message
      if (onUploadSuccess) {
        onUploadSuccess(response.material);
      }

      alert('Material uploaded successfully! It will be available after admin approval.');

    } catch (error) {
      console.error('Upload error:', error);
      setError(error.response?.data?.error || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const fileInput = document.getElementById('fileInput');
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(droppedFile);
      fileInput.files = dataTransfer.files;
      handleFileChange({ target: { files: dataTransfer.files } });
    }
  };

  return (
    <div className="upload-form-container">
      <h2 className="upload-title">Upload New Material</h2>
      
      <form onSubmit={handleSubmit} className="upload-form">
        {error && <div className="alert alert-danger">{error}</div>}

        {/* File Upload Section */}
        <div className="form-section">
          <h3 className="section-title">1. Select PDF File</h3>
          <div 
            className={`file-upload-area ${file ? 'has-file' : ''}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById('fileInput').click()}
          >
            {file ? (
              <>
                <i className="fas fa-file-pdf"></i>
                <div className="file-info">
                  <h4>{file.name}</h4>
                  <p>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
                <button 
                  type="button" 
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  Change File
                </button>
              </>
            ) : (
              <>
                <i className="fas fa-cloud-upload-alt"></i>
                <div>
                  <p>Drag & drop your PDF file here or click to browse</p>
                  <p className="file-hint">Maximum file size: 50MB</p>
                </div>
              </>
            )}
            <input
              type="file"
              id="fileInput"
              accept=".pdf"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>
          
          {uploading && (
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
              <span className="progress-text">{progress}%</span>
            </div>
          )}
        </div>

        {/* Material Details Section */}
        <div className="form-section">
          <h3 className="section-title">2. Material Details</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., OOP Week 1 Lecture Notes"
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Course Code *</label>
              <select
                name="courseCode"
                value={formData.courseCode}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="">Select Course</option>
                {Object.entries(courses).map(([dept, deptCourses]) => (
                  <optgroup key={dept} label={`${dept} Courses`}>
                    {deptCourses.map(course => (
                      <option key={course.code} value={course.code}>
                        {course.code} - {course.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="form-control"
                min="1"
                max="5"
                placeholder="e.g., 3"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Semester *</label>
              <select
                name="semester"
                value={formData.semester}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="Fall">Fall</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept.code} value={dept.name}>
                    {dept.name} ({dept.code})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">School</label>
              <input
                type="text"
                name="school"
                value={formData.school}
                onChange={handleInputChange}
                className="form-control"
                readOnly
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder="Brief description of the material..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Chapter (Optional)</label>
              <input
                type="text"
                name="chapter"
                value={formData.chapter}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., Chapter 1: Introduction"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Topic (Optional)</label>
              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., Inheritance, Polymorphism"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary btn-lg"
            disabled={uploading}
          >
            {uploading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Uploading...
              </>
            ) : (
              <>
                <i className="fas fa-upload"></i>
                Upload Material
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadForm;