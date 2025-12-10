const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");

// Employee routes
router.post("/save", employeeController.saveEmployee);
router.post("/loginDetails", employeeController.saveLoginDetails);
router.post("/login", employeeController.login);
router.post("/getEmployee", employeeController.getEmployeeByCredentials);
router.put("/update", employeeController.updateEmployee);
router.post("/getLogin", employeeController.getEmployeeLoginDetails);
router.post("/checkUsername", employeeController.checkUsername);
router.get("/checkName", employeeController.checkName);
router.get("/:userid", employeeController.getEmployee);
router.get("/", employeeController.getAllEmployees);

module.exports = router;
