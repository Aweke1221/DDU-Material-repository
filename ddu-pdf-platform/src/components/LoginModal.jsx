import React, { useState } from 'react';

const LoginModal = ({ isOpen, onClose }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login successful! Redirecting to dashboard...');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        <h2 style={{marginBottom: '20px', color: 'var(--primary-color)'}}>Teacher Login</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="loginEmail">Email Address</label>
            <input 
              type="email" 
              id="loginEmail" 
              className="form-control" 
              placeholder="teacher@ddu.edu.et"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="loginPassword">Password</label>
            <input 
              type="password" 
              id="loginPassword" 
              className="form-control" 
              placeholder="Enter your password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-success" style={{width: '100%', padding: '12px', marginTop: '20px'}}>
            <i className="fas fa-sign-in-alt"></i> Login
          </button>
        </form>
        
        <p style={{textAlign: 'center', marginTop: '20px', color: '#666'}}>
          For student access, no login is required. Simply browse and download materials.
        </p>
      </div>
    </div>
  );
};

export default LoginModal;