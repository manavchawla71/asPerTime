const Leave = require("../models/Leave");
const Employee = require("../models/Employee");

// Request leave
exports.requestLeave = async (req, res) => {
  try {
    const { userid, leaveType, startDate, endDate, numberOfDays, reason } =
      req.body;

    const employee = await Employee.findById(userid);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Check leave balance
    const leaveField = leaveType.toLowerCase();
    if (employee[leaveField] < numberOfDays) {
      return res.status(400).json({
        message: `Insufficient ${leaveType} balance. Available: ${employee[leaveField]} days`,
      });
    }

    const leave = new Leave({
      employee: userid,
      leaveType,
      startDate,
      endDate,
      numberOfDays,
      reason,
    });

    await leave.save();
    res.status(201).json({ message: "Leave request submitted", leave });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get pending leaves
exports.getPendingLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ status: "pending" })
      .populate("employee")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get employee leaves
exports.getEmployeeLeaves = async (req, res) => {
  try {
    const { userid } = req.params;

    const leaves = await Leave.find({ employee: userid }).sort({
      createdAt: -1,
    });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve leave
exports.approveLeave = async (req, res) => {
  try {
    const { leaveId, approverUserId } = req.body;

    const leave = await Leave.findById(leaveId);
    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    leave.status = "approved";
    leave.approvedBy = approverUserId;
    leave.approvalDate = new Date();

    // Deduct leave balance
    const employee = await Employee.findById(leave.employee);
    const leaveField = leave.leaveType.toLowerCase();
    employee[leaveField] -= leave.numberOfDays;
    await employee.save();

    await leave.save();
    res.json({ message: "Leave approved", leave });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject leave
exports.rejectLeave = async (req, res) => {
  try {
    const { leaveId, reason } = req.body;

    const leave = await Leave.findById(leaveId);
    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    leave.status = "rejected";
    leave.approvalDate = new Date();
    if (reason) leave.reason = reason;

    await leave.save();
    res.json({ message: "Leave rejected", leave });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all leaves
exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("employee")
      .populate("approvedBy")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check if leave date overlaps with existing leaves
exports.checkLeaveDate = async (req, res) => {
  try {
    const { userid, startDate, endDate } = req.body;

    if (!userid || !startDate || !endDate) {
      return res
        .status(400)
        .json({ message: "userid, startDate, and endDate are required" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    const overlappingLeaves = await Leave.find({
      employee: userid,
      status: { $in: ["pending", "approved"] },
      $or: [{ startDate: { $lte: end }, endDate: { $gte: start } }],
    });

    const hasConflict = overlappingLeaves.length > 0;
    res.json({ hasConflict, overlappingLeaves });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
