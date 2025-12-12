// src/components/Header.jsx
import React from 'react';
import './Header.css';

const Header = ({ currentPage, onNavigate, isLoggedIn, user, onLogout }) => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
          <i className="fas fa-university"></i>
          <div className="logo-text">
            <h1>Dire Dawa University</h1>
            <p>Digital Learning Materials Hub</p>
          </div>
        </div>

        <nav className="nav">
          <ul className="nav-list">
            <li>
              <button 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => onNavigate('home')}
              >
                <i className="fas fa-home"></i> Home
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'browse' ? 'active' : ''}`}
                onClick={() => onNavigate('browse')}
              >
                <i className="fas fa-compass"></i> Browse
              </button>
            </li>
            
            {isLoggedIn && user?.role === 'teacher' && (
              <li>
                <button 
                  className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                  onClick={() => onNavigate('dashboard')}
                >
                  <i className="fas fa-chalkboard-teacher"></i> Dashboard
                </button>
              </li>
            )}
            
            {isLoggedIn && user?.role === 'admin' && (
              <li>
                <button 
                  className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
                  onClick={() => onNavigate('admin')}
                >
                  <i className="fas fa-user-shield"></i> Admin
                </button>
              </li>
            )}
          </ul>
        </nav>

        <div className="auth-section">
          {isLoggedIn ? (
            <div className="user-menu">
              <div className="user-info">
                <div className="user-avatar">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <div className="user-details">
                  <span className="user-name">{user?.firstName} {user?.lastName}</span>
                  <span className="user-role">{user?.role}</span>
                </div>
              </div>
              <button onClick={onLogout} className="btn btn-outline">
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button 
                className="btn btn-outline"
                onClick={() => onNavigate('login')}
              >
                <i className="fas fa-sign-in-alt"></i> Login
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate('register')}
              >
                <i className="fas fa-user-plus"></i> Register
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;