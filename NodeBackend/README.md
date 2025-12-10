# ASperTime Location-Based Attendance System - Node.js Backend

## Overview

This is the Node.js/Express backend for the ASperTime location-based attendance system, converted from Spring Boot to Node.js with MongoDB as the database.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

## Project Structure

```
NodeBackend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controllers/
│   ├── employeeController.js # Employee management logic
│   ├── attendanceController.js # Attendance tracking logic
│   └── leaveController.js    # Leave management logic
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── models/
│   ├── Employee.js           # Employee schema
│   ├── LoginDetails.js       # Login credentials schema
│   ├── AttendanceLog.js      # Attendance log schema
│   ├── Leave.js              # Leave request schema
│   └── EmployeeLeaveApproval.js # Leave approval schema
├── routes/
│   ├── employee.js           # Employee routes
│   ├── attendance.js         # Attendance routes
│   └── leave.js              # Leave routes
├── server.js                 # Main server entry point
├── .env                      # Environment variables
├── package.json              # Dependencies
└── README.md                 # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Setup Steps

1. Navigate to the NodeBackend directory:

```bash
cd NodeBackend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   - Edit `.env` file and update MongoDB URI and JWT secret:

```env
MONGODB_URI=mongodb://localhost:27017/aspertime
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

4. Start the server:

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Employee Management

#### 1. Create Employee

- **POST** `/employee/save`
- **Body:** `{ name, email, gender, mobileNo, department, designation }`

#### 2. Save Login Details

- **POST** `/employee/loginDetails`
- **Body:** `{ username, password, userId }`

#### 3. Login

- **POST** `/employee/login`
- **Body:** `{ username, password }`
- **Returns:** JWT token and userId

#### 4. Get Employee by Credentials

- **POST** `/employee/getEmployee`
- **Body:** `{ username, password }`

#### 5. Update Employee

- **PUT** `/employee/update`
- **Body:** `{ userid, name, email, gender, mobileNo, department, designation }`

#### 6. Get Employee Login Details

- **POST** `/employee/getLogin`
- **Body:** `{ userid }`

#### 7. Check Username Availability

- **POST** `/employee/checkUsername`
- **Body:** `{ username }`

#### 8. Get Employee by ID

- **GET** `/employee/:userid`

#### 9. Get All Employees

- **GET** `/employee/`

### Attendance Management

#### 10. Punch In

- **POST** `/home/punchin`
- **Body:** `{ userid }`

#### 11. Punch Out

- **POST** `/home/punchout`
- **Body:** `{ userid }`

#### 12. Get Today's Attendance

- **GET** `/home/today/:userid`

#### 13. Get Attendance by Date Range

- **POST** `/home/daterange`
- **Body:** `{ userid, startDate, endDate }`

#### 14. Get All Attendance Records

- **GET** `/home/`

#### 15. Get Department Attendance

- **GET** `/home/department/:department`

### Leave Management

#### 16. Request Leave

- **POST** `/leave/request`
- **Body:** `{ userid, leaveType, startDate, endDate, numberOfDays, reason }`

#### 17. Get Pending Leaves

- **GET** `/leave/pending`

#### 18. Get Employee Leaves

- **GET** `/leave/employee/:userid`

#### 19. Approve Leave

- **POST** `/leave/approve`
- **Body:** `{ leaveId, approverUserId }`

#### 20. Reject Leave

- **POST** `/leave/reject`
- **Body:** `{ leaveId, reason }`

#### 21. Get All Leaves

- **GET** `/leave/`

## Database Models

### Employee

- userid (ObjectId)
- name (String)
- email (String, unique)
- gender (String)
- mobileNo (String)
- department (String)
- cl (Number, default: 15)
- el (Number, default: 10)
- ml (Number, default: 5)
- designation (String)
- monthlyScore (Number, default: 1)
- createdAt (Date)
- updatedAt (Date)

### LoginDetails

- username (String, unique)
- password (String, hashed)
- hashCode (String)
- employee (ObjectId, reference to Employee)
- createdAt (Date)

### AttendanceLog

- serial (ObjectId)
- employee (ObjectId, reference to Employee)
- punchIn (String)
- punchOut (String)
- totaltime (Number)
- date (Date)
- attendance (String)
- department (String)
- createdAt (Date)

### Leave

- employee (ObjectId, reference to Employee)
- leaveType (String: CL, EL, ML)
- startDate (Date)
- endDate (Date)
- numberOfDays (Number)
- reason (String)
- status (String: pending, approved, rejected)
- approvedBy (ObjectId, reference to Employee)
- approvalDate (Date)
- createdAt (Date)

## Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- CORS protection
- Input validation
- Error handling middleware

## Development

### Running Tests

```bash
npm test
```

### Code Structure

- Controllers handle business logic
- Models define database schemas
- Routes map HTTP requests to controllers
- Middleware handles authentication and error handling

## Migration from Spring Boot

The following mapping was done during conversion:

| Spring Boot       | Node.js             |
| ----------------- | ------------------- |
| JPA Entities      | Mongoose Models     |
| Service Layer     | Controllers         |
| Spring Controller | Express Routes      |
| MySQL             | MongoDB             |
| Spring Security   | JWT Middleware      |
| Jackson (JSON)    | Express body-parser |

## Environment Variables

- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `NODE_ENV`: Environment (development/production)
- `CORS_ORIGIN`: Allowed CORS origin (default: http://localhost:4200)
- `MAX_FILE_SIZE`: Maximum file upload size

## Notes

1. MongoDB must be running locally or the connection string must be valid
2. Update `JWT_SECRET` in production
3. Ensure Angular frontend is configured to use the correct backend URL
4. Default credentials in environment are for development only

## Future Enhancements

- Add request validation middleware
- Implement rate limiting
- Add comprehensive logging
- Add file upload functionality for employee profiles
- Implement location-based geofencing
- Add real-time notifications using Socket.io
- Add comprehensive API documentation with Swagger

## Troubleshooting

**MongoDB Connection Error:**

- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

**Port Already in Use:**

- Change PORT in `.env`
- Kill existing process: `lsof -ti:5000 | xargs kill -9` (Linux/Mac)

**JWT Token Errors:**

- Ensure `JWT_SECRET` is set in `.env`
- Check token expiration in frontend

## License

ISC
