# Quick Start Guide - ASperTime (Node.js + MongoDB)

## 5-Minute Setup

### Step 1: Install MongoDB

**Windows:**

- Download from: https://www.mongodb.com/try/download/community
- Run installer and follow the installation wizard
- MongoDB will start as a service

**Mac:**

```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**

```bash
sudo apt-get install -y mongodb
sudo service mongodb start
```

### Step 2: Setup Backend

```bash
cd NodeBackend
npm install
```

Create/update `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aspertime
JWT_SECRET=aspertime_secret_key
NODE_ENV=development
CORS_ORIGIN=http://localhost:4200
```

Start the backend:

```bash
npm run dev
```

You should see:

```
MongoDB Connected: localhost
Server is running on port 5000
```

### Step 3: Setup Frontend

```bash
cd Frontend
npm install
ng serve
```

Open browser: `http://localhost:4200`

## Verify Installation

### Test Backend Health

```bash
curl http://localhost:5000/health
```

Expected response:

```json
{ "message": "Server is running" }
```

### Test Create Employee

```bash
curl -X POST http://localhost:5000/employee/save \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@test.com",
    "gender": "Male",
    "mobileNo": "9876543210",
    "department": "IT",
    "designation": "Software Engineer"
  }'
```

### Test Login

First, create login details:

```bash
curl -X POST http://localhost:5000/employee/loginDetails \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123",
    "userId": "EMPLOYEE_ID_FROM_PREVIOUS_RESPONSE"
  }'
```

Then login:

```bash
curl -X POST http://localhost:5000/employee/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123"
  }'
```

Expected response:

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "507f1f77bcf86cd799439011"
}
```

## File Structure

```
NodeBackend/
├── config/db.js              ← MongoDB connection
├── models/                   ← Database schemas
│   ├── Employee.js
│   ├── LoginDetails.js
│   ├── AttendanceLog.js
│   └── Leave.js
├── controllers/              ← Business logic
│   ├── employeeController.js
│   ├── attendanceController.js
│   └── leaveController.js
├── routes/                   ← API endpoints
│   ├── employee.js
│   ├── attendance.js
│   └── leave.js
├── middleware/
│   └── auth.js              ← JWT authentication
├── server.js                ← Main server
├── package.json             ← Dependencies
├── .env                     ← Configuration
└── README.md                ← Full documentation
```

## Common Commands

### Backend

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start

# Install dependencies
npm install
```

### Frontend

```bash
# Development server
ng serve

# Build for production
ng build --prod

# Run tests
ng test
```

### MongoDB

Access MongoDB shell:

```bash
mongosh  # New versions
mongo    # Older versions
```

Common commands:

```javascript
// Show databases
show dbs

// Use database
use aspertime

// Show collections
show collections

// Find all employees
db.employees.find()

// Find one employee
db.employees.findOne()

// Count employees
db.employees.countDocuments()

// Clear collection
db.employees.deleteMany({})
```

## Troubleshooting

### MongoDB won't start

```bash
# Check if MongoDB is running
mongosh

# If connection refused, start MongoDB service
# Windows: Services > MongoDB Server
# Mac: brew services start mongodb-community
# Linux: sudo service mongodb start
```

### Port 5000 already in use

```bash
# Kill process on port 5000
# Linux/Mac:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Frontend can't connect to backend

1. Ensure backend is running: `curl http://localhost:5000/health`
2. Check environment.ts has correct URL
3. Check CORS is enabled in backend (.env has CORS_ORIGIN)

### CORS errors

Update `.env`:

```env
CORS_ORIGIN=http://localhost:4200
```

## Default Credentials (After First Setup)

Once you create an employee and login details:

```
Email: john@test.com
Username: johndoe
Password: password123
```

## API Endpoints Quick Reference

### Employee

- `POST /employee/save` - Create employee
- `POST /employee/loginDetails` - Add login
- `POST /employee/login` - Login
- `POST /employee/getEmployee` - Get employee by credentials
- `PUT /employee/update` - Update employee
- `GET /employee/:userid` - Get employee by ID

### Attendance

- `POST /home/punchin` - Punch in
- `POST /home/punchout` - Punch out
- `GET /home/today/:userid` - Today's attendance
- `POST /home/daterange` - Attendance by date range
- `GET /home/department/:department` - Department attendance

### Leave

- `POST /leave/request` - Request leave
- `GET /leave/employee/:userid` - Employee's leaves
- `GET /leave/pending` - All pending leaves
- `POST /leave/approve` - Approve leave
- `POST /leave/reject` - Reject leave

## Next Steps

1. ✅ Setup complete!
2. Test the application through the Angular UI
3. Create employee accounts and test login
4. Test punch in/out functionality
5. Test leave requests
6. Read full documentation in `MIGRATION_GUIDE.md` and `NodeBackend/README.md`

## Support

For detailed information:

- Backend: See `NodeBackend/README.md`
- Migration details: See `MIGRATION_GUIDE.md`
- Angular: See `Frontend/README.md`

Happy coding! 🚀
