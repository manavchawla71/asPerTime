# Testing Instructions - ASperTime Location-based Attendance System

## Prerequisites
- MongoDB Atlas account (or local MongoDB running)
- Node.js 14+ installed
- Angular CLI installed
- Both backends running on their respective ports

## Step-by-Step Testing

### 1. Start Node.js Backend
```bash
cd NodeBackend
npm install  # Run this first time only
npm start    # or npm run dev for development with nodemon
```
**Expected**: Server running on port 5000 with MongoDB connected

### 2. Start Angular Frontend
```bash
cd Frontend
npm install  # Run this first time only
ng serve --port 4201
```
**Expected**: Frontend running on http://localhost:4201

### 3. User Registration/Sign Up Flow
1. Navigate to http://localhost:4201
2. Click "Sign Up" or Registration button
3. Fill in the form:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Mobile: `9876543210`
   - Gender: Select from dropdown
   - Department: `CSE` or similar
   - Designation: `Professor` or similar
4. Click "Save" button
5. **Expected**: 
   - No error in console
   - Success message appears
   - Employee record created in MongoDB

### 4. Login Flow
1. After registration, you'll be prompted to create login credentials
2. Enter username and password
3. Click Login
4. **Expected**: 
   - Redirected to home page
   - Session maintained

### 5. Attendance Punch In/Out
1. On home page, click "Punch In"
2. **Expected**: Punch in time recorded
3. Click "Punch Out"
4. **Expected**: Punch out time recorded with total hours calculated

### 6. Leave Request
1. Navigate to Leave section
2. Click "Apply Leave"
3. Select leave type (CL/EL/ML)
4. Select dates
5. Add reason
6. Click "Submit"
7. **Expected**: Leave request saved with "pending" status

### 7. Common Errors & Fixes

#### Error: "Port 4200 is already in use"
**Solution**: Use different port
```bash
ng serve --port 4201
```

#### Error: "CheckName endpoint returns 500"
**Fix Applied**: Now implemented in Node backend at `/employee/checkName`

#### Error: "MongoDB connection failed"
**Solution**: 
- Check MongoDB Atlas credentials in `.env`
- Or start local MongoDB: `mongod`

#### Error: "CORS error"
**Solution**: CORS is already configured in `server.js`
- Frontend: http://localhost:4200 or 4201
- Backend: http://localhost:5000

### 8. API Endpoints Summary

**Employee Routes** (`/employee`)
- `POST /save` - Register new employee
- `POST /login` - Login with credentials
- `POST /loginDetails` - Save login details
- `POST /getEmployee` - Get employee by credentials
- `PUT /update` - Update employee profile
- `GET /checkUsername` - Verify username availability
- `GET /checkName` - Check name with department/designation
- `GET /:userid` - Get employee by ID
- `GET /` - Get all employees

**Attendance Routes** (`/home`)
- `POST /punchin` - Record punch in
- `POST /punchout` - Record punch out
- `GET /today/:userid` - Today's attendance
- `POST /daterange` - Get attendance by date range
- `GET /department/:department` - Department attendance
- `GET /` - All attendance records

**Leave Routes** (`/leave`)
- `POST /request` - Request leave
- `GET /pending` - Get pending leave requests
- `GET /employee/:userid` - Employee's leave history
- `POST /approve` - Approve leave
- `POST /reject` - Reject leave
- `POST /checkDate` - Check leave date conflicts
- `GET /` - All leaves

### 9. MongoDB Collections Expected
- `employees` - Employee records
- `logindetails` - Login credentials
- `attendancelogs` - Attendance punch records
- `leaves` - Leave requests
- `employeeleaveapprovals` - Leave approval records

### 10. Troubleshooting Checklist
- [ ] Node backend running on port 5000
- [ ] MongoDB connected (check console logs)
- [ ] Angular frontend running on port 4201
- [ ] No CORS errors in browser console
- [ ] Network tab shows 200/201 responses for API calls
- [ ] .env file has correct MongoDB URI
- [ ] npm_modules installed in both Frontend and NodeBackend
