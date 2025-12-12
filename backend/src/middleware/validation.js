const { body, validationResult } = require('express-validator');

// User registration validation
const validateRegister = [
  body('firstName')
    .trim()
    .notEmpty().withMessage('First name is required')
    .isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  
  body('lastName')
    .trim()
    .notEmpty().withMessage('Last name is required')
    .isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/\d/).withMessage('Password must contain a number'),
  
  body('role')
    .optional()
    .isIn(['student', 'teacher']).withMessage('Invalid role'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

// Login validation
const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email'),
  
  body('password')
    .notEmpty().withMessage('Password is required'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

// Material upload validation
const validateMaterial = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  
  body('courseCode')
    .trim()
    .notEmpty().withMessage('Course code is required'),
  
  body('courseName')
    .trim()
    .notEmpty().withMessage('Course name is required'),
  
  body('year')
    .isInt({ min: 1, max: 5 }).withMessage('Year must be between 1 and 5'),
  
  body('semester')
    .isIn(['Fall', 'Spring', 'Summer']).withMessage('Invalid semester'),
  
  body('academicYear')
    .trim()
    .notEmpty().withMessage('Academic year is required'),
  
  body('department')
    .trim()
    .notEmpty().withMessage('Department is required'),
  
  body('school')
    .trim()
    .notEmpty().withMessage('School is required'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

module.exports = {
  validateRegister,
  validateLogin,
  validateMaterial
};