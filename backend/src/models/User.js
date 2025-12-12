const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Information
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  
  // Authentication
  password: { type: String, required: true, minlength: 6 },
  role: { 
    type: String, 
    enum: ['student', 'teacher', 'admin', 'super_admin'],
    default: 'student'
  },
  
  // Verification & Status
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  verificationToken: String,
  verificationTokenExpires: Date,
  
  // Teacher Specific
  teacherId: { type: String, unique: true, sparse: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  title: { type: String, enum: ['Mr', 'Ms', 'Mrs', 'Dr', 'Prof'] },
  qualifications: [String],
  officeLocation: String,
  phone: String,
  
  // Student Specific
  studentId: { type: String, unique: true, sparse: true },
  admissionYear: Number,
  currentYear: Number,
  program: { type: mongoose.Schema.Types.ObjectId, ref: 'Program' },
  
  // Statistics
  lastLogin: Date,
  loginAttempts: { type: Number, default: 0 },
  lockUntil: Date,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Check if account is locked
userSchema.methods.isLocked = function() {
  return this.lockUntil && this.lockUntil > Date.now();
};

// Increment login attempts
userSchema.methods.incLoginAttempts = async function() {
  this.loginAttempts += 1;
  
  if (this.loginAttempts >= parseInt(process.env.MAX_LOGIN_ATTEMPTS || 5)) {
    const lockTime = parseInt(process.env.LOCK_TIME || 15) * 60 * 1000;
    this.lockUntil = Date.now() + lockTime;
  }
  
  await this.save();
};

// Reset login attempts on successful login
userSchema.methods.resetLoginAttempts = async function() {
  this.loginAttempts = 0;
  this.lockUntil = undefined;
  await this.save();
};

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ isVerified: 1 });
userSchema.index({ department: 1 });
userSchema.index({ createdAt: -1 });

module.exports = mongoose.model('User', userSchema);