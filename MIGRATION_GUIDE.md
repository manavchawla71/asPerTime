# ASperTime - Migration from Spring Boot to Node.js + MongoDB

## Overview

This document outlines the successful migration of the ASperTime location-based attendance system from a Spring Boot + MySQL architecture to a Node.js + MongoDB architecture with Angular frontend.

## Project Structure After Migration

```
Aspertime-location-based-attendance-system/
├── Backend/                    # Original Spring Boot (can be archived)
├── NodeBackend/                # New Node.js backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── employeeController.js
│   │   ├── attendanceController.js
│   │   └── leaveController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Employee.js
│   │   ├── LoginDetails.js
│   │   ├── AttendanceLog.js
│   │   ├── Leave.js
│   │   └── EmployeeLeaveApproval.js
│   ├── routes/
│   │   ├── employee.js
│   │   ├── attendance.js
│   │   └── leave.js
│   ├── .env
│   ├── server.js
│   ├── package.json
│   └── README.md
└── Frontend/                   # Updated Angular frontend
    ├── src/
    │   ├── app/
    │   │   ├── service/
    │   │   │   ├── http.service.ts (UPDATED)
    │   │   │   └── ...
    │   │   └── ...
    │   └── environments/
    │       ├── environment.ts (UPDATED)
    │       └── environment.prod.ts (UPDATED)
    └── ...
```

## Technology Stack Mapping

### Backend

| Spring Boot                  | Node.js             |
| ---------------------------- | ------------------- |
| Spring Framework             | Express.js          |
| JPA Entities                 | Mongoose Models     |
| Service Layer                | Controllers         |
| MySQL Database               | MongoDB             |
| Spring Security              | JWT Middleware      |
| @Controller, @RequestMapping | Express Routes      |
| Jackson (JSON)               | Express body-parser |

### Frontend

| Technology         | Status                                |
| ------------------ | ------------------------------------- |
| Angular 8          | ✅ Unchanged                          |
| TypeScript         | ✅ Unchanged                          |
| HTTP Requests      | ✅ Updated to use POST instead of GET |
| Environment Config | ✅ Updated with backendUrl            |

## Key Changes

### 1. HTTP Service Updates

**Before (Spring Boot with GET):**

```typescript
LoginCheck(user: loginModel): Observable<Object> {
  return this.http.get('http://localhost:5000/employee/login', {
    params: { username: user.username, password: user.password }
  });
}
```

**After (Node.js with POST):**

```typescript
LoginCheck(user: loginModel): Observable<Object> {
  return this.http.post(`${this.backendUrl}/employee/login`, user, this.httpOptions);
}
```

### 2. Request Method Changes

- **GET → POST**: Login, employee creation, updates now use POST/PUT
- **Parameters**: Changed from URL query params to request body
- **Headers**: Added Content-Type headers

### 3. Database Changes

**MySQL Tables → MongoDB Collections:**

- `Employee_Details` → `employees`
- `AttendanceLog` → `attendancelogs`
- `loginDetails` → `logindetails`
- `Leave` → `leaves`
- `EmployeeLeaveApproval` → `employeeleaveapprovals`

### 4. Authentication

**Before**: No built-in JWT
**After**: JWT tokens on successful login

```typescript
// Response includes token
{
  message: 'Login successful',
  token: 'eyJhbGciOiJIUzI1NiIs...',
  userId: '507f1f77bcf86cd799439011'
}
```

### 5. Password Security

**Before**: Hashcode storage (unclear implementation)
**After**: bcryptjs for secure password hashing

## API Endpoint Mapping

### Employee Endpoints

| Function          | Spring Boot                   | Node.js                        | Change         |
| ----------------- | ----------------------------- | ------------------------------ | -------------- |
| Create Employee   | POST `/employee/save`         | POST `/employee/save`          | ✅ Same        |
| Save Login        | POST `/employee/loginDetails` | POST `/employee/loginDetails`  | ✅ Same        |
| Login             | GET `/employee/login`         | POST `/employee/login`         | Method changed |
| Get Employee      | GET `/employee/getEmployee`   | POST `/employee/getEmployee`   | Method changed |
| Update Employee   | POST `/employee/update`       | PUT `/employee/update`         | Method changed |
| Get Login Details | POST `/employee/getLogin`     | POST `/employee/getLogin`      | ✅ Same        |
| Check Username    | GET `/employee/checkUsername` | POST `/employee/checkUsername` | Method changed |

### Attendance Endpoints

| Function         | Spring Boot                     | Node.js                            | Change                     |
| ---------------- | ------------------------------- | ---------------------------------- | -------------------------- |
| Punch In         | GET `/home/punchin`             | POST `/home/punchin`               | Method changed, body param |
| Punch Out        | GET `/home/punchout`            | POST `/home/punchout`              | Method changed, body param |
| Get Weekly       | GET `/home/getWeeklyAttendance` | POST `/home/daterange`             | New endpoint               |
| Today Attendance | GET `/home/getTodayAttendance`  | GET `/home/department/:department` | New endpoint               |

### Leave Endpoints

| Function     | Spring Boot                     | Node.js                                  | Change        |
| ------------ | ------------------------------- | ---------------------------------------- | ------------- |
| Apply Leave  | POST `/home/leave`              | POST `/leave/request`                    | New path      |
| Get Leaves   | GET `/home/getLeave`            | GET `/leave/employee/:userid`            | New path      |
| Admin Leaves | GET `/home/getLeavesAdmin`      | GET `/leave/pending`                     | New endpoint  |
| Update Leave | GET `/home/updateLeaveApproval` | POST `/leave/approve` or `/leave/reject` | New endpoints |

## Data Model Changes

### Employee Model

**Mongoose Schema:**

```javascript
{
  userid: ObjectId,
  name: String,
  email: String (unique),
  gender: String,
  mobileNo: String,
  department: String,
  cl: Number (CasualLeave, default: 15),
  el: Number (EarnedLeave, default: 10),
  ml: Number (MedicalLeave, default: 5),
  designation: String,
  monthlyScore: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### AttendanceLog Model

**Mongoose Schema:**

```javascript
{
  serial: ObjectId,
  employee: ObjectId (reference to Employee),
  punchIn: String,
  punchOut: String,
  totaltime: Number (in minutes),
  date: Date,
  attendance: String,
  department: String,
  createdAt: Date
}
```

### Leave Model (New)

**Mongoose Schema:**

```javascript
{
  employee: ObjectId (reference to Employee),
  leaveType: String (enum: CL, EL, ML),
  startDate: Date,
  endDate: Date,
  numberOfDays: Number,
  reason: String,
  status: String (enum: pending, approved, rejected),
  approvedBy: ObjectId (reference to Employee),
  approvalDate: Date,
  createdAt: Date
}
```

## Installation & Setup

### Prerequisites

- Node.js v14+
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to NodeBackend:

```bash
cd NodeBackend
```

2. Install dependencies:

```bash
npm install
```

3. Configure .env file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aspertime
JWT_SECRET=your_secret_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:4200
```

4. Start server:

```bash
npm run dev    # Development with auto-reload
npm start      # Production
```

### Frontend Setup

1. Navigate to Frontend:

```bash
cd Frontend
```

2. Install dependencies:

```bash
npm install
```

3. Environment already configured to use `http://localhost:5000`

4. Start Angular:

```bash
ng serve
# or
npm start
```

Visit `http://localhost:4200`

## MongoDB Setup

### Local Installation

**Windows:**

```bash
# Download and install from https://www.mongodb.com/try/download/community
# Or use Chocolatey
choco install mongodb-community
mongod
```

**Linux:**

```bash
sudo apt-get install -y mongodb
sudo service mongodb start
```

**Mac:**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### MongoDB Connection

Connect to MongoDB:

```bash
mongo
# or for newer versions
mongosh
```

Create database:

```javascript
use aspertime
```

### Data Migration (if needed)

To migrate data from MySQL to MongoDB, you can:

1. Export MySQL data as JSON
2. Use MongoDB import tools
3. Or manually create collections

Example CSV to MongoDB import:

```bash
mongoimport --db aspertime --collection employees --type csv \
  --headerline --file employees.csv
```

## Environment Configuration

### Frontend Environment Files

**environment.ts** (Development):

```typescript
export const environment = {
  production: false,
  backendUrl: 'http://localhost:5000',
  firebaseConfig: { ... }
};
```

**environment.prod.ts** (Production):

```typescript
export const environment = {
  production: true,
  backendUrl: 'https://your-production-api.com',
  firebaseConfig: { ... }
};
```

### Backend .env File

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/aspertime

# Security
JWT_SECRET=change_this_in_production_to_a_strong_secret

# CORS
CORS_ORIGIN=http://localhost:4200
```

## Common Issues & Solutions

### MongoDB Connection Error

```
MongoError: connect ECONNREFUSED
```

**Solution:**

- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify MongoDB is installed correctly

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

- Check `CORS_ORIGIN` in .env
- Ensure backend has CORS middleware enabled
- Update frontend environment URL

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**

```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9  # Mac/Linux
netstat -ano | findstr :5000   # Windows
taskkill /PID <PID> /F         # Windows
```

### JWT Token Issues

```
Token is not valid
```

**Solution:**

- Ensure `JWT_SECRET` is set consistently
- Check token expiration (default: 7 days)
- Clear browser cache and re-login

## Testing

### Test Employee Creation

```bash
curl -X POST http://localhost:5000/employee/save \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "gender": "Male",
    "mobileNo": "1234567890",
    "department": "IT",
    "designation": "Developer"
  }'
```

### Test Login

```bash
curl -X POST http://localhost:5000/employee/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123"
  }'
```

### Test Punch In

```bash
curl -X POST http://localhost:5000/home/punchin \
  -H "Content-Type: application/json" \
  -d '{"userid": "507f1f77bcf86cd799439011"}'
```

## Performance Considerations

### MongoDB Indexing

For better performance, create indexes:

```javascript
db.logindetails.createIndex({ username: 1 }, { unique: true });
db.employees.createIndex({ email: 1 }, { unique: true });
db.attendancelogs.createIndex({ employee: 1, date: -1 });
db.leaves.createIndex({ employee: 1, status: 1 });
```

### Connection Pooling

Node.js automatically handles connection pooling with Mongoose. Default is 10 connections.

## Deployment

### Heroku Deployment

1. Create `Procfile`:

```
web: node server.js
```

2. Set environment variables:

```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
```

3. Deploy:

```bash
git push heroku main
```

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

## Rollback Plan

If you need to revert to Spring Boot:

1. Original Spring Boot backend is still available in `/Backend` directory
2. Revert http.service.ts to use GET requests with query parameters
3. Update environment.ts to point to Spring Boot endpoint
4. Restart Angular frontend

## Future Enhancements

1. **Real-time Updates**: Implement Socket.io for live attendance updates
2. **Geofencing**: Add location-based punch in/out verification
3. **File Uploads**: Implement employee profile image storage (AWS S3 or similar)
4. **Notifications**: Add email/SMS notifications for leave approvals
5. **Advanced Analytics**: MongoDB aggregation for attendance reports
6. **Mobile App**: Build React Native or Flutter mobile app
7. **Rate Limiting**: Implement express-rate-limit for API protection
8. **Logging**: Add Winston or Morgan for comprehensive logging
9. **Caching**: Implement Redis for frequently accessed data
10. **Microservices**: Split into separate services for scalability

## Support & Documentation

- Node.js Backend: See `NodeBackend/README.md`
- Express Docs: https://expressjs.com/
- Mongoose Docs: https://mongoosejs.com/
- MongoDB Docs: https://docs.mongodb.com/
- Angular Docs: https://angular.io/docs

## Checklist for Deployment

- [ ] MongoDB instance created and running
- [ ] .env file configured with all required variables
- [ ] npm dependencies installed: `npm install`
- [ ] Backend tested locally: `npm run dev`
- [ ] Frontend environment.ts updated with backend URL
- [ ] Angular frontend tested: `ng serve`
- [ ] End-to-end login flow tested
- [ ] Punch in/out functionality tested
- [ ] Leave request process tested
- [ ] JWT token validation working
- [ ] CORS configured correctly
- [ ] Error handling tested
- [ ] Production environment variables set
- [ ] Backup of database created

## Migration Complete ✅

The ASperTime project has been successfully migrated from Spring Boot + MySQL to Node.js + MongoDB. The Angular frontend has been updated to work with the new backend API structure.

### Summary of Changes:

- ✅ Node.js/Express backend created
- ✅ MongoDB models designed and implemented
- ✅ RESTful API endpoints created
- ✅ JWT authentication implemented
- ✅ Angular services updated
- ✅ Environment configuration updated
- ✅ Comprehensive documentation provided

The system is now ready for development, testing, and deployment!
