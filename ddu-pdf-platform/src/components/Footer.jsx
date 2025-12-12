import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Dire Dawa University</h3>
            <p>Providing quality education through accessible digital resources for all students and faculty.</p>
            <p><i className="fas fa-map-marker-alt"></i> Dire Dawa, Ethiopia</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/browse">Browse Materials</Link></li>
              <li><Link to="/search">Search</Link></li>
              <li><Link to="/dashboard">Teacher Portal</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Schools</h3>
            <ul>
              <li><Link to="/browse">Engineering & Technology</Link></li>
              <li><Link to="/browse">Health Sciences</Link></li>
              <li><Link to="/browse">Business & Economics</Link></li>
              <li><Link to="/browse">Natural Sciences</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact</h3>
            <p><i className="fas fa-envelope"></i> support@ddu.edu.et</p>
            <p><i className="fas fa-phone"></i> +251 25 111 1234</p>
            <p><i className="fas fa-clock"></i> Mon-Fri: 8:30AM - 5:30PM</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Dire Dawa University - Digital Learning Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;