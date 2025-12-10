# API Documentation - Complete Endpoint Reference

## Base URL
```
http://localhost:5000
```

---

## Employee Endpoints

### 1. Register Employee
**POST** `/employee/save`

**Request**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "gender": "Male",
  "mobileNo": "9876543210",
  "department": "CSE",
  "designation": "Professor"
}
```

**Response** (201)
```json
{
  "message": "Employee saved successfully",
  "employee": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "department": "CSE",
    "cl": 15,
    "el": 10,
    "ml": 5
  }
}
```

---

### 2. Save Login Details
**POST** `/employee/loginDetails`

**Request**
```json
{
  "username": "johndoe",
  "password": "password123",
  "userId": "507f1f77bcf86cd799439011"
}
```

**Response** (201)
```json
{
  "message": "Login details saved successfully"
}
```

---

### 3. User Login
**POST** `/employee/login`

**Request**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Response** (200)
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011"
}
```

**Error** (401)
```json
{
  "message": "Invalid credentials"
}
```

---

### 4. Get Employee by Credentials
**POST** `/employee/getEmployee`

**Request**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Response** (200)
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "gender": "Male",
  "mobileNo": "9876543210",
  "department": "CSE",
  "designation": "Professor",
  "cl": 15,
  "el": 10,
  "ml": 5,
  "monthlyScore": 1
}
```

---

### 5. Update Employee
**PUT** `/employee/update`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "gender": "Male",
  "mobileNo": "9876543211",
  "department": "CSE",
  "designation": "Associate Professor"
}
```

**Response** (200)
```json
{
  "message": "Employee updated successfully",
  "employee": { /* updated employee object */ }
}
```

---

### 6. Get Login Details
**POST** `/employee/getLogin`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011"
}
```

**Response** (200)
```json
{
  "username": "johndoe",
  "password": "hashed_password",
  "hashCode": "optional_hash"
}
```

---

### 7. Check Username Availability
**POST** `/employee/checkUsername`

**Request**
```json
{
  "username": "johndoe"
}
```

**Response** (200)
```json
{
  "exists": false
}
```

---

### 8. Check Name with Department & Designation ⭐ FIXED
**GET** `/employee/checkName?name=John&department=CSE&designation=Professor`

**Response** (200)
```json
{
  "exists": false
}
```

---

### 9. Get Employee by ID
**GET** `/employee/507f1f77bcf86cd799439011`

**Response** (200)
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "department": "CSE",
  "designation": "Professor",
  "cl": 15,
  "el": 10,
  "ml": 5,
  "monthlyScore": 1
}
```

---

### 10. Get All Employees
**GET** `/employee/`

**Response** (200)
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "department": "CSE"
  },
  { /* more employees */ }
]
```

---

## Attendance Endpoints

### 1. Punch In
**POST** `/home/punchin`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011"
}
```

**Response** (200)
```json
{
  "message": "Punch in successful",
  "attendance": {
    "_id": "507f191e810c19729de860ea",
    "employee": "507f1f77bcf86cd799439011",
    "punchIn": "09:30:45",
    "date": "2024-12-08T09:30:45.000Z",
    "department": "CSE",
    "attendance": "Present"
  }
}
```

---

### 2. Punch Out
**POST** `/home/punchout`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011"
}
```

**Response** (200)
```json
{
  "message": "Punch out successful",
  "attendance": {
    "_id": "507f191e810c19729de860ea",
    "punchIn": "09:30:45",
    "punchOut": "17:45:30",
    "totaltime": 485,
    "attendance": "Present"
  }
}
```

---

### 3. Get Today's Attendance
**GET** `/home/today/507f1f77bcf86cd799439011`

**Response** (200)
```json
{
  "_id": "507f191e810c19729de860ea",
  "employee": { /* employee details */ },
  "punchIn": "09:30:45",
  "punchOut": "17:45:30",
  "totaltime": 485,
  "date": "2024-12-08T00:00:00.000Z",
  "attendance": "Present"
}
```

---

### 4. Get Attendance by Date Range
**POST** `/home/daterange`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "startDate": "2024-12-01",
  "endDate": "2024-12-08"
}
```

**Response** (200)
```json
[
  { /* attendance records */ },
  { /* attendance records */ }
]
```

---

### 5. Get Department Attendance
**GET** `/home/department/CSE`

**Response** (200)
```json
[
  { /* attendance record for CSE department */ },
  { /* more records */ }
]
```

---

### 6. Get All Attendance
**GET** `/home/`

**Response** (200)
```json
[
  { /* all attendance records */ }
]
```

---

## Leave Endpoints

### 1. Request Leave
**POST** `/leave/request`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "leaveType": "CL",
  "startDate": "2024-12-15",
  "endDate": "2024-12-17",
  "numberOfDays": 3,
  "reason": "Family visit"
}
```

**Response** (201)
```json
{
  "message": "Leave request submitted",
  "leave": {
    "_id": "507f191e810c19729de860eb",
    "employee": "507f1f77bcf86cd799439011",
    "leaveType": "CL",
    "startDate": "2024-12-15T00:00:00.000Z",
    "endDate": "2024-12-17T00:00:00.000Z",
    "numberOfDays": 3,
    "status": "pending"
  }
}
```

---

### 2. Get Pending Leaves
**GET** `/leave/pending`

**Response** (200)
```json
[
  {
    "_id": "507f191e810c19729de860eb",
    "employee": { /* employee details */ },
    "leaveType": "CL",
    "numberOfDays": 3,
    "status": "pending",
    "reason": "Family visit"
  }
]
```

---

### 3. Get Employee Leave History
**GET** `/leave/employee/507f1f77bcf86cd799439011`

**Response** (200)
```json
[
  { /* leave records for this employee */ }
]
```

---

### 4. Approve Leave
**POST** `/leave/approve`

**Request**
```json
{
  "leaveId": "507f191e810c19729de860eb",
  "approverUserId": "507f1f77bcf86cd799439012"
}
```

**Response** (200)
```json
{
  "message": "Leave approved",
  "leave": {
    "_id": "507f191e810c19729de860eb",
    "status": "approved",
    "approvedBy": "507f1f77bcf86cd799439012",
    "approvalDate": "2024-12-08T10:00:00.000Z"
  }
}
```

---

### 5. Reject Leave
**POST** `/leave/reject`

**Request**
```json
{
  "leaveId": "507f191e810c19729de860eb",
  "reason": "Insufficient coverage"
}
```

**Response** (200)
```json
{
  "message": "Leave rejected",
  "leave": {
    "_id": "507f191e810c19729de860eb",
    "status": "rejected"
  }
}
```

---

### 6. Check Leave Date Conflict ⭐ FIXED
**POST** `/leave/checkDate`

**Request**
```json
{
  "userid": "507f1f77bcf86cd799439011",
  "startDate": "2024-12-15",
  "endDate": "2024-12-17"
}
```

**Response** (200)
```json
{
  "hasConflict": false,
  "overlappingLeaves": []
}
```

---

### 7. Get All Leaves
**GET** `/leave/`

**Response** (200)
```json
[
  { /* all leave records with employee and approver details */ }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Username and password are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "message": "Employee not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Error message here"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid credentials |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Backend error |

---

## Notes

- All timestamps are in ISO 8601 format
- Leave types: `CL` (Casual), `EL` (Earned), `ML` (Medical)
- Leave status: `pending`, `approved`, `rejected`
- Attendance status: `Present`, `Absent`, `Half-day`
- Employee IDs are MongoDB ObjectIds (24-character hex strings)

---

**Generated**: December 8, 2025
**Last Updated**: After bug fixes
