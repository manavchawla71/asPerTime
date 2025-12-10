const mongoose = require("mongoose");

const attendanceLogSchema = new mongoose.Schema({
  serial: {
    type: mongoose.Schema.Types.ObjectId,
    auto: true,
  },
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },
  punchIn: String,
  punchOut: String,
  totaltime: {
    type: Number,
    default: 0,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  attendance: String,
  department: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AttendanceLog", attendanceLogSchema);
