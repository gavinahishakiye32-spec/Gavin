const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['Admin', 'Librarian', 'Member'],
    default: 'Member'
  },
  phone: {
    type: String,
    default: ''
  },
  memberSince: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
