# Quick Reference Card

## 🎯 Your Error - FIXED ✅

### Problem
When clicking "Save" on signup form:
```
GET http://localhost:5000/employee/checkName → 500 Error
```

### Solution Applied
Added missing endpoint in Node backend:
- File: `NodeBackend/controllers/employeeController.js`
- Function: `checkName` - checks if employee exists with dept/designation
- Route: `GET /employee/checkName` 
- Also fixed bonus endpoint: `POST /leave/checkDate`

---

## 🚀 Quick Start Commands

### Terminal 1 - Start MongoDB (if local)
```bash
mongod
```

### Terminal 2 - Start Node Backend
```bash
cd "c:\Users\EXPERT SOLUTIONS\projects\web-dev projects\Aspertime-location-based-attendance-system\NodeBackend"
npm start
```

### Terminal 3 - Start Angular Frontend
```bash
cd "c:\Users\EXPERT SOLUTIONS\projects\web-dev projects\Aspertime-location-based-attendance-system\Frontend"
ng serve --port 4201
```

Then open: **http://localhost:4201**

---

## 📍 Port Configuration

| Component | Port | URL |
|-----------|------|-----|
| Node Backend | 5000 | http://localhost:5000 |
| Angular Frontend | 4201 | http://localhost:4201 |
| MongoDB | 27017 | (internal) |

---

## 🔍 Debugging Tips

### Check Backend Logs
Look for:
```
✅ MongoDB Connected: cluster0.ikznvik.mongodb.net
✅ Server is running on port 5000
```

### Check Frontend Console (F12)
Should see:
```
✅ No CORS errors
✅ API calls returning 200/201
✅ No TypeScript compilation errors
```

### Network Tab Issues
| Error | Solution |
|-------|----------|
| 404 Not Found | Endpoint not implemented |
| 500 Internal Error | Backend logic error - check console |
| CORS error | Backend CORS config issue |
| Connection refused | Backend not running on port 5000 |

---

## 📊 MongoDB Collections

After signup, check MongoDB:
```javascript
// In MongoDB Atlas console
db.employees.findOne()  // Should see new employee
db.logindetails.findOne()  // Should see credentials
```

---

## ✅ Testing Checklist

- [ ] Backend running on port 5000 (shows MongoDB connection)
- [ ] Frontend running on port 4201 (shows app login screen)
- [ ] Can enter signup form without errors
- [ ] Click "Save" creates employee successfully
- [ ] No errors in browser console (F12)
- [ ] No errors in backend terminal

---

## 📞 Files Modified for Bug Fix

1. **NodeBackend/controllers/employeeController.js**
   - Added: `checkName` function

2. **NodeBackend/routes/employee.js**
   - Added: `router.get('/checkName', ...)`

3. **NodeBackend/controllers/leaveController.js**
   - Added: `checkLeaveDate` function

4. **NodeBackend/routes/leave.js**
   - Added: `router.post('/checkDate', ...)`

5. **Frontend/src/app/service/http.service.ts**
   - Fixed: Removed syntax errors (extra braces)
   - Cleaned: Removed warning console logs

---

## 🎓 Tech Stack Summary

| Layer | Technology |
|-------|------------|
| Frontend | Angular 8.1.1 + TypeScript |
| Backend | Node.js + Express.js |
| Database | MongoDB (Atlas) |
| Auth | JWT + bcryptjs |
| Other | CORS, Mongoose ODM |

---

## 💡 Pro Tips

1. **Save Terminal Output**: Helpful for debugging
   ```bash
   npm start > backend.log 2>&1
   ```

2. **Watch Mode for Development**:
   ```bash
   npm run dev  # Uses nodemon for auto-restart
   ```

3. **Clear Backend Data** (careful!):
   ```javascript
   // In MongoDB console
   db.employees.deleteMany({})
   ```

4. **Test API Directly**:
   ```bash
   curl -X POST http://localhost:5000/employee/checkUsername \
     -H "Content-Type: application/json" \
     -d '{"username":"test"}'
   ```

---

## 📚 Additional Resources

- **Testing Guide**: See `TESTING_GUIDE.md`
- **Bug Fix Details**: See `BUG_FIX_REPORT.md`
- **Migration Info**: See `MIGRATION_COMPLETE.md`

---

**Last Updated**: December 8, 2025
**Status**: ✅ All Fixes Applied and Ready to Test
