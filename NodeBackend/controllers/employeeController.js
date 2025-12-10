const Employee = require("../models/Employee");
const LoginDetails = require("../models/LoginDetails");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Save employee personal details
exports.saveEmployee = async (req, res) => {
  try {
    console.log("API: 1 - Create an Employee - /save");
    console.log("Request body: " + JSON.stringify(req.body));

    // Handle both PascalCase (from Angular frontend) and camelCase
    const name = req.body.name;
    const email = req.body.Email;
    const gender = req.body.Gender;
    const mobileNo = req.body.MobileNo;
    const department = req.body.Department;
    const designation = req.body.Designation;

    console.log(
      `Received: name=${name}, email=${email}, gender=${gender}, mobileNo=${mobileNo}, department=${department}, designation=${designation}`
    );

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const employee = new Employee({
      name,
      email,
      gender,
      mobileNo,
      department,
      designation,
    });

    await employee.save();
    res.status(201).json({ message: "Employee saved successfully", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Save login details
exports.saveLoginDetails = async (req, res) => {
  try {
    console.log("API: 2 - Save login registration details - /loginDetails");
    const { username, password, userId } = req.body;

    // Check if username already exists
    const existingLogin = await LoginDetails.findOne({ username });
    if (existingLogin) {
      return res.status(400).json({ message: "Username already taken" });
    }

    // Check if employee exists
    const employee = await Employee.findById(userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const loginDetails = new LoginDetails({
      username,
      password,
      employee: userId,
    });

    await loginDetails.save();
    res.status(201).json({ message: "Login details saved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    console.log("API: 3 - Checking Login details - /login");
    console.log("Request body:", req.body);
    const { username, password } = req.body;

    console.log(`Attempting login with username: ${username}`);

    if (!username || !password) {
      console.log("Missing username or password");
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const loginDetails = await LoginDetails.findOne({ username }).populate(
      "employee"
    );

    console.log(`LoginDetails found: ${loginDetails ? "YES" : "NO"}`);

    if (!loginDetails) {
      console.log(`User ${username} not found`);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await loginDetails.matchPassword(password);
    console.log(`Password valid: ${isPasswordValid}`);

    if (!isPasswordValid) {
      console.log(`Password mismatch for user ${username}`);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: loginDetails.employee._id },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      userId: loginDetails.employee._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get employee by login credentials
exports.getEmployeeByCredentials = async (req, res) => {
  try {
    console.log(
      "API: 4 - Getting an employee with login details after login - /getEmployee"
    );
    const { username, password } = req.body;

    const loginDetails = await LoginDetails.findOne({ username }).populate(
      "employee"
    );

    if (!loginDetails) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await loginDetails.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const employee = loginDetails.employee;
    res.json({
      userid: employee._id,
      name: employee.name,
      email: employee.email,
      gender: employee.gender,
      mobileNo: employee.mobileNo,
      department: employee.department,
      designation: employee.designation,
      cl: employee.cl,
      el: employee.el,
      ml: employee.ml,
      monthlyScore: employee.monthlyScore,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update employee details
exports.updateEmployee = async (req, res) => {
  try {
    console.log("API: 5 - Updating an employee - /update");
    console.log("Update request body: " + JSON.stringify(req.body));

    // Handle both PascalCase (from Angular frontend) and camelCase
    const userid = req.body.userid;
    const name = req.body.name;
    const email = req.body.email || req.body.Email;
    const gender = req.body.gender || req.body.Gender;
    const mobileNo = req.body.mobileNo || req.body.MobileNo;
    const department = req.body.department || req.body.Department;
    const designation = req.body.designation || req.body.Designation;

    console.log(`Updating employee ${userid}: name=${name}, email=${email}`);

    const employee = await Employee.findByIdAndUpdate(
      userid,
      {
        name,
        email,
        gender,
        mobileNo,
        department,
        designation,
        updatedAt: Date.now(),
      },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated successfully", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get employee login details
exports.getEmployeeLoginDetails = async (req, res) => {
  try {
    console.log("API: 6 - Getting login details - /getLogin");
    const { userid } = req.body;

    const loginDetails = await LoginDetails.findOne({ employee: userid });

    if (!loginDetails) {
      return res.status(404).json({ message: "Login details not found" });
    }

    res.json({
      username: loginDetails.username,
      password: loginDetails.password,
      hashCode: loginDetails.hashCode,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check if username exists
exports.checkUsername = async (req, res) => {
  try {
    console.log("API: 7 - Checking username - /checkUsername");
    const { username } = req.body;

    const loginDetails = await LoginDetails.findOne({ username });
    const exists = !!loginDetails;

    res.json({ exists });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get employee by userid
exports.getEmployee = async (req, res) => {
  try {
    const { userid } = req.params;

    const employee = await Employee.findById(userid);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({
      userid: employee._id,
      name: employee.name,
      email: employee.email,
      gender: employee.gender,
      mobileNo: employee.mobileNo,
      department: employee.department,
      designation: employee.designation,
      cl: employee.cl,
      el: employee.el,
      ml: employee.ml,
      monthlyScore: employee.monthlyScore,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check if employee name exists with specific department and designation
exports.checkName = async (req, res) => {
  try {
    console.log("API: 8 - Checking name - /checkName");
    const { name, department, designation } = req.query;

    if (!name || !department || !designation) {
      return res
        .status(400)
        .json({ message: "Name, department, and designation are required" });
    }

    const employee = await Employee.findOne({ name, department, designation });
    const exists = !!employee;

    res.json({ exists });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all employees
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().select("-__v");
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
