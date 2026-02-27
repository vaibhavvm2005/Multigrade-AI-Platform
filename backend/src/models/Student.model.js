const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true
  },
  grade: {
    type: Number,
    required: [true, 'Grade is required'],
    min: 1,
    max: 12
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: 3,
    max: 20
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  parentName: String,
  parentPhone: String,
  address: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('Student', StudentSchema);