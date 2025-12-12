const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  year: { type: Number, required: true, min: 1, max: 5 },
  semester: { type: String, enum: ['Fall', 'Spring', 'Summer', 'Both'] },
  credits: { type: Number, default: 3 },
  prerequisites: [{ type: String }],
  objectives: [String],
  learningOutcomes: [String],
  isActive: { type: Boolean, default: true },
  materials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Material' }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);