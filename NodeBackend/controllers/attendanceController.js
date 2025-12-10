const AttendanceLog = require("../models/AttendanceLog");
const Employee = require("../models/Employee");

// Punch in
exports.punchIn = async (req, res) => {
  try {
    console.log("API: 10 - Punching in attendance - /punchin");
    console.log("Request body:", req.body);
    const { userid } = req.body;

    console.log(`Punch In request for userid: ${userid}`);

    // Check if already punched in today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingRecord = await AttendanceLog.findOne({
      employee: userid,
      date: { $gte: today },
      punchIn: { $ne: null },
    });

    if (existingRecord && !existingRecord.punchOut) {
      console.log("Already punched in today");
      return res
        .status(400)
        .json({ message: "Already punched in. Please punch out first." });
    }

    const employee = await Employee.findById(userid);
    if (!employee) {
      console.log(`Employee not found with id: ${userid}`);
      return res.status(404).json({ message: "Employee not found" });
    }

    const now = new Date();
    const punchInTime = now.toLocaleTimeString();

    const attendance = new AttendanceLog({
      employee: userid,
      punchIn: punchInTime,
      date: now,
      department: employee.department,
      attendance: "Present",
    });

    await attendance.save();
    console.log("Punch in successful for", userid);
    res.json({ message: "Punch in successful", attendance });
  } catch (error) {
    console.log("Punch in error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Punch out
exports.punchOut = async (req, res) => {
  try {
    console.log("API: 11 - Punching out attendance - /punchout");
    console.log("Request body:", req.body);
    const { userid } = req.body;

    console.log(`Punch Out request for userid: ${userid}`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendanceRecord = await AttendanceLog.findOne({
      employee: userid,
      date: { $gte: today },
      punchIn: { $ne: null },
      punchOut: null,
    });

    if (!attendanceRecord) {
      console.log("No active punch in found for", userid);
      return res.status(400).json({ message: "No active punch in found" });
    }

    const now = new Date();
    const punchOutTime = now.toLocaleTimeString();

    // Calculate total time
    const punchInTime = new Date(`2024-01-01 ${attendanceRecord.punchIn}`);
    const punchOutTimeObj = new Date(`2024-01-01 ${punchOutTime}`);
    const totalMinutes = Math.floor(
      (punchOutTimeObj - punchInTime) / (1000 * 60)
    );

    attendanceRecord.punchOut = punchOutTime;
    attendanceRecord.totaltime = totalMinutes;

    await attendanceRecord.save();
    console.log("Punch out successful for", userid);
    res.json({ message: "Punch out successful", attendance: attendanceRecord });
  } catch (error) {
    console.log("Punch out error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get today's attendance
exports.getTodayAttendance = async (req, res) => {
  try {
    const { userid } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const attendance = await AttendanceLog.findOne({
      employee: userid,
      date: { $gte: today, $lt: tomorrow },
    }).populate("employee");

    if (!attendance) {
      return res.json({ message: "No attendance record for today" });
    }

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance records by date range
exports.getAttendanceByDateRange = async (req, res) => {
  try {
    const { userid, startDate, endDate } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setDate(end.getDate() + 1);

    const records = await AttendanceLog.find({
      employee: userid,
      date: { $gte: start, $lt: end },
    })
      .populate("employee")
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all attendance logs
exports.getAllAttendance = async (req, res) => {
  try {
    const records = await AttendanceLog.find()
      .populate("employee")
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get department attendance
exports.getDepartmentAttendance = async (req, res) => {
  try {
    const { department } = req.params;

    const records = await AttendanceLog.find({ department })
      .populate("employee")
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
