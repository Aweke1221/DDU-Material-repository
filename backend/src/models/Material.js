const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  // Basic Information
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  
  // File Information
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  thumbnailUrl: String,
  fileSize: { type: Number, required: true }, // in bytes
  fileType: { type: String, default: 'application/pdf' },
  pages: Number,
  
  // Storage Management
  storageProvider: { 
    type: String, 
    enum: ['cloudinary', 'backblaze', 'aws'],
    default: 'cloudinary'
  },
  storageTier: { 
    type: String, 
    enum: ['hot', 'cold', 'archived'],
    default: 'hot'
  },
  publicId: String, // Cloudinary public ID
  
  // Course Information
  course: {
    code: { type: String, required: true },
    name: { type: String, required: true },
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }
  },
  
  // Academic Information
  year: { type: Number, required: true, min: 1, max: 5 },
  semester: { type: String, enum: ['Fall', 'Spring', 'Summer'], required: true },
  academicYear: { type: String, required: true }, // e.g., "2023-2024"
  chapter: String,
  topic: String,
  tags: [String],
  
  // Department & School
  department: {
    name: { type: String, required: true },
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' }
  },
  school: {
    name: { type: String, required: true },
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'School' }
  },
  
  // Teacher Information
  teacher: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    email: String
  },
  
  // Statistics
  downloads: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  lastDownloaded: Date,
  
  // Status & Moderation
  isPublished: { type: Boolean, default: true },
  isApproved: { type: Boolean, default: false }, // Needs admin approval
  isFeatured: { type: Boolean, default: false },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: Date,
  
  // Timestamps
  uploadedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes for fast queries
materialSchema.index({ 'course.code': 1 });
materialSchema.index({ year: 1 });
materialSchema.index({ semester: 1 });
materialSchema.index({ 'department.id': 1 });
materialSchema.index({ 'teacher.id': 1 });
materialSchema.index({ uploadedAt: -1 });
materialSchema.index({ downloads: -1 });
materialSchema.index({ views: -1 });
materialSchema.index({ tags: 1 });
materialSchema.index({ isApproved: 1 });
materialSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Material', materialSchema);