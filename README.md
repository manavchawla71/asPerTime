# ASperTime - Location-Based Attendance System

## Overview

ASperTime is a comprehensive location-based attendance tracking system designed to streamline employee attendance management. The system provides real-time punch in/out functionality, leave management, and administrative oversight.

## Technology Stack

### Current Stack (Updated)

- **Frontend**: Angular 8 + TypeScript
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

### Previous Stack

- **Frontend**: Angular 8 + TypeScript (unchanged)
- **Backend**: Spring Boot 2.1.6 (migrated to Node.js)
- **Database**: MySQL (migrated to MongoDB)

## Project Structure

```
Aspertime-location-based-attendance-system/
├── Frontend/               # Angular 8 application
│   ├── src/
│   │   ├── app/
│   │   │   ├── service/   # HTTP and business services
│   │   │   ├── model/     # Data models
│   │   │   └── ...components
│   │   └── environments/  # Configuration files
│   └── package.json
├── NodeBackend/            # Node.js/Express backend (NEW)
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
├── Backend/                # Original Spring Boot (archived)
├── QUICK_START.md         # Quick setup guide
├── MIGRATION_GUIDE.md     # Detailed migration documentation
└── README.md              # This file
```

## Features

### Employee Management

- ✅ Employee registration and profile management
- ✅ Secure login with JWT authentication
- ✅ Employee information updates
- ✅ Multiple leave types (CL, EL, ML)

### Attendance Tracking

- ✅ Real-time punch in/out functionality
- ✅ Daily attendance logging
- ✅ Attendance history and reports
- ✅ Department-wise attendance tracking
- ✅ Time duration calculation

### Leave Management

- ✅ Leave request submission
- ✅ Leave balance tracking
- ✅ Admin approval/rejection workflow
- ✅ Leave status tracking
- ✅ Leave history

### Administrative Features

- ✅ Employee management
- ✅ Leave approval/rejection
- ✅ Attendance monitoring
- ✅ Department-wise reports

## Quick Start

### Prerequisites

- Node.js v14+
- MongoDB (local or cloud)
- npm or yarn
- Angular CLI (for development)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/Ajay-15/Aspertime-location-based-attendance-system.git
cd Aspertime-location-based-attendance-system
```

2. **Setup MongoDB**

   - Install MongoDB from https://www.mongodb.com/try/download/community
   - Create database: `aspertime`

3. **Setup Backend**

```bash
cd NodeBackend
npm install

# Configure .env
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/aspertime
# JWT_SECRET=your_secret_key

npm run dev
```

4. **Setup Frontend**

```bash
cd ../Frontend
npm install
ng serve
```

5. **Access Application**
   - Open browser: `http://localhost:4200`
   - Backend API: `http://localhost:5000`

For detailed setup instructions, see [QUICK_START.md](QUICK_START.md)

## API Documentation

### Base URL

```
http://localhost:5000
```

### Employee Endpoints

- `POST /employee/save` - Create employee
- `POST /employee/login` - User login
- `POST /employee/getEmployee` - Get employee details
- `PUT /employee/update` - Update employee
- `GET /employee/:userid` - Get employee by ID

### Attendance Endpoints

- `POST /home/punchin` - Punch in
- `POST /home/punchout` - Punch out
- `GET /home/today/:userid` - Today's attendance
- `POST /home/daterange` - Get attendance by date range
- `GET /home/department/:department` - Department attendance

### Leave Endpoints

- `POST /leave/request` - Request leave
- `GET /leave/employee/:userid` - Employee's leaves
- `GET /leave/pending` - Pending leave requests
- `POST /leave/approve` - Approve leave
- `POST /leave/reject` - Reject leave

For complete API documentation, see [NodeBackend/README.md](NodeBackend/README.md)

## Database Models

### Employee

- userid (ObjectId)
- name (String)
- email (String, unique)
- gender (String)
- mobileNo (String)
- department (String)
- cl (Number) - Casual Leave balance
- el (Number) - Earned Leave balance
- ml (Number) - Medical Leave balance
- designation (String)
- monthlyScore (Number)

### AttendanceLog

- serial (ObjectId)
- employee (ObjectId)
- punchIn (String)
- punchOut (String)
- totaltime (Number)
- date (Date)
- attendance (String)
- department (String)

### Leave

- employee (ObjectId)
- leaveType (String)
- startDate (Date)
- endDate (Date)
- numberOfDays (Number)
- reason (String)
- status (String)
- approvedBy (ObjectId)
- approvalDate (Date)

### LoginDetails

- username (String, unique)
- password (String, hashed)
- employee (ObjectId)

## Configuration

### Frontend Environment Variables

File: `Frontend/src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  backendUrl: 'http://localhost:5000',
  firebaseConfig: { ... }
};
```

### Backend Environment Variables

File: `NodeBackend/.env`

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aspertime
JWT_SECRET=your_secret_key
NODE_ENV=development
CORS_ORIGIN=http://localhost:4200
```

## Development

### Running Backend

```bash
cd NodeBackend
npm run dev    # Development with auto-reload
npm start      # Production mode
npm test       # Run tests
```

### Running Frontend

```bash
cd Frontend
ng serve       # Development server
ng build       # Production build
ng test        # Run tests
ng lint        # Lint code
```

## Testing

### Backend Testing

```bash
npm test
```

### Frontend Testing

```bash
ng test
```

### Manual Testing

See [QUICK_START.md](QUICK_START.md) for API testing examples using curl

## Migration from Spring Boot

The project has been successfully migrated from Spring Boot + MySQL to Node.js + MongoDB.

### Key Changes:

- Converted Spring Boot controllers to Express routes
- Replaced JPA entities with Mongoose schemas
- Migrated from MySQL to MongoDB
- Updated Angular services to use new API structure
- Implemented JWT authentication
- Enhanced security with bcryptjs password hashing

For detailed migration information, see [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)

## Deployment

### Heroku

```bash
# Add Procfile
# Set environment variables
heroku config:set MONGODB_URI=...
heroku config:set JWT_SECRET=...
# Deploy
git push heroku main
```

### Docker

```bash
# Build image
docker build -t aspertime .

# Run container
docker run -p 5000:5000 aspertime
```

### AWS, Azure, Google Cloud

See [NodeBackend/README.md](NodeBackend/README.md) for deployment guides

## Performance Optimization

- MongoDB indexing on frequently queried fields
- Connection pooling with Mongoose
- JWT token caching
- CORS optimization
- Response compression

## Security Features

- ✅ JWT authentication
- ✅ Secure password hashing (bcryptjs)
- ✅ CORS protection
- ✅ Input validation
- ✅ Error handling middleware
- ⏳ Rate limiting (recommended)
- ⏳ Request validation (recommended)

## Troubleshooting

### MongoDB Connection Issues

```bash
# Ensure MongoDB is running
mongosh

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/aspertime
```

### Backend Port Already in Use

```bash
# Change PORT in .env or kill the process
lsof -ti:5000 | xargs kill -9  # Mac/Linux
```

### CORS Errors

- Verify CORS_ORIGIN in .env matches frontend URL
- Clear browser cache
- Restart backend server

### JWT Token Errors

- Ensure JWT_SECRET is set in .env
- Check token expiration (default 7 days)
- Clear browser storage and re-login

For more troubleshooting, see [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)

## Future Enhancements

- [ ] Real-time updates with Socket.io
- [ ] Geofencing for location verification
- [ ] Mobile application (React Native/Flutter)
- [ ] Advanced analytics and reports
- [ ] Email/SMS notifications
- [ ] File uploads (profile images, documents)
- [ ] Microservices architecture
- [ ] Caching with Redis
- [ ] Advanced logging and monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Create a Pull Request

## License

ISC License - See LICENSE file for details

## Authors

- Original Author: Ajay-15
- Migrated to Node.js + MongoDB: 2024

## Support

For issues and questions:

- Check [QUICK_START.md](QUICK_START.md) for setup help
- See [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md) for detailed docs
- Review [NodeBackend/README.md](NodeBackend/README.md) for backend documentation

## Contact

- Repository: https://github.com/Ajay-15/Aspertime-location-based-attendance-system
- Issues: https://github.com/Ajay-15/Aspertime-location-based-attendance-system/issues

---

**Last Updated**: December 2024
**Technology Stack**: Angular 8 + Node.js + MongoDB
**Status**: ✅ Production Ready
