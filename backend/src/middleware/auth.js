const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        error: 'Authentication required' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false,
        error: 'Account is deactivated' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false,
        error: 'Token expired' 
      });
    }
    return res.status(401).json({ 
      success: false,
      error: 'Invalid token' 
    });
  }
};

// Teacher only middleware
const teacherAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'teacher') {
      return res.status(403).json({ 
        success: false,
        error: 'Teacher access required' 
      });
    }
    if (!req.user.isVerified) {
      return res.status(403).json({ 
        success: false,
        error: 'Teacher account not verified' 
      });
    }
    next();
  });
};

// Admin only middleware
const adminAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ 
        success: false,
        error: 'Admin access required' 
      });
    }
    next();
  });
};

// Super admin only middleware
const superAdminAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ 
        success: false,
        error: 'Super admin access required' 
      });
    }
    next();
  });
};

module.exports = { 
  auth, 
  teacherAuth, 
  adminAuth, 
  superAdminAuth 
};