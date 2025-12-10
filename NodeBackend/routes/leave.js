const express = require("express");
const router = express.Router();
const leaveController = require("../controllers/leaveController");

// Leave routes
router.post("/request", leaveController.requestLeave);
router.get("/pending", leaveController.getPendingLeaves);
router.get("/employee/:userid", leaveController.getEmployeeLeaves);
router.post("/approve", leaveController.approveLeave);
router.post("/reject", leaveController.rejectLeave);
router.post("/checkDate", leaveController.checkLeaveDate);
router.get("/", leaveController.getAllLeaves);

module.exports = router;
