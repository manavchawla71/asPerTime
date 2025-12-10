const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");

// Attendance routes
router.post("/punchin", attendanceController.punchIn);
router.post("/punchout", attendanceController.punchOut);
router.get("/today/:userid", attendanceController.getTodayAttendance);
router.post("/daterange", attendanceController.getAttendanceByDateRange);
router.get("/", attendanceController.getAllAttendance);
router.get(
  "/department/:department",
  attendanceController.getDepartmentAttendance
);

module.exports = router;
