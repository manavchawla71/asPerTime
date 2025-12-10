const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  userid: {
    type: mongoose.Schema.Types.ObjectId,
    auto: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  gender: String,
  mobileNo: String,
  department: String,
  cl: {
    type: Number,
    default: 15
  },
  el: {
    type: Number,
    default: 10
  },
  ml: {
    type: Number,
    default: 5
  },
  designation: String,
  monthlyScore: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Employee', employeeSchema);
