import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { loginModel } from '../model/Login.model';
import { Observable } from 'rxjs';
import { Employee } from '../model/Register.model';
import { attendance } from '../model/attendance.model';
import { EmployeeProfileModel } from '../model/EmployeeProfile.model';
import { AttendanceLog } from '../model/attendancelog.model';
import { LeaveModel } from '../model/Leave.model';
import { TodayAttendanceModel } from '../model/TodayAttendance.model';
import { checkDateModel } from '../model/checkDateModel.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private backendUrl = environment.backendUrl || 'http://localhost:5000';
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // Login with POST request (Node.js expects POST)
  LoginCheck(user: loginModel): Observable<Object> {
    return this.http.post(`${this.backendUrl}/employee/login`, user, this.httpOptions);
  }

  //for saving employee login details
  CreateEmployeeLoginDetails(user: loginModel): Observable<Object> {
    return this.http.post(`${this.backendUrl}/employee/loginDetails`, user, this.httpOptions);
  }

  //for saving employee personal details
  CreateEmployee(employee: Employee): Observable<Object> {
    return this.http.post(`${this.backendUrl}/employee/save`, employee, this.httpOptions);
  }

  //for getting employee after login
  GetEmployee(user): Observable<Employee> {
    return this.http.post<Employee>(`${this.backendUrl}/employee/getEmployee`, user, this.httpOptions);
  }

  //for punching in
  PunchIn(employeeId: string): Observable<Object> {
    return this.http.post(`${this.backendUrl}/home/punchin`, 
      { userid: employeeId }, 
      this.httpOptions);
  }

  //for punching out
  PunchOut(employeeId: string): Observable<Object> {
    return this.http.post(`${this.backendUrl}/home/punchout`,
      { userid: employeeId },
      this.httpOptions);
  }

  //for getting attendance record 
  GetAttendance(employee: Employee): Observable<attendance> {
    return this.http.post<attendance>(`${this.backendUrl}/home/daterange`, {
      userid: employee.userid,
      startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
      endDate: new Date()
    }, this.httpOptions);
  }

  //Update Employee Details
  UpdateEmployee(employee: Employee): Observable<Object> {
    console.log(employee);
    return this.http.put(`${this.backendUrl}/employee/update`, employee, this.httpOptions);
  }

  //for getting attendance record 
  GetWeeklyAttendance(employeeId: string): Observable<AttendanceLog[]> {
    return this.http.post<AttendanceLog[]>(`${this.backendUrl}/home/daterange`, {
      userid: employeeId,
      startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
      endDate: new Date()
    }, this.httpOptions);
  }

  // for applying leaves
  ApplyLeave(leave): Observable<Object> {
    return this.http.post(`${this.backendUrl}/leave/request`, leave, this.httpOptions);
  }

  // for getting the submitted leaves
  GetLeave(employeeId: string): Observable<LeaveModel[]> {
    return this.http.get<LeaveModel[]>(`${this.backendUrl}/leave/employee/${employeeId}`, this.httpOptions);
  }

  GetHello(): Observable<Object> {
    return this.http.get(`${this.backendUrl}/health`, this.httpOptions);
  }

  // Getting Today's attendance
  GetTodayAttendance(department: string): Observable<TodayAttendanceModel[]> {
    return this.http.get<TodayAttendanceModel[]>(`${this.backendUrl}/home/department/${department}`, this.httpOptions);
  }

  //Checking username
  checkUsername(username: string): Observable<Object> {
    return this.http.post(`${this.backendUrl}/employee/checkUsername`,
      { username: username },
      this.httpOptions);
  }

  CheckHashCode(employee: Employee): Observable<loginModel> {
    return this.http.post<loginModel>(`${this.backendUrl}/employee/getLogin`, employee, this.httpOptions);
  }

  //Checking Name in the Designation
  CheckName(Name: string, department: string, designation: string): Observable<Object> {
    return this.http.get(`${this.backendUrl}/employee/checkName`, {
      params: {
        name: Name,
        department: department,
        designation: designation
      }
    });
  }

  checkLeaveDate(checkDate: checkDateModel): Observable<Object> {
    return this.http.post(`${this.backendUrl}/leave/checkDate`, checkDate, this.httpOptions);
  }

  GetAdminLeaves(department: string): Observable<LeaveModel[]> {
    return this.http.get<LeaveModel[]>(`${this.backendUrl}/leave/pending`, this.httpOptions);
  }

  UpdateLeave(LeaveId: number, ApprovalStatus: string, leaveType: string, empId: string): Observable<Object> {
    if (ApprovalStatus === 'approved') {
      return this.http.post(`${this.backendUrl}/leave/approve`,
        { leaveId: LeaveId },
        this.httpOptions);
    } else {
      return this.http.post(`${this.backendUrl}/leave/reject`,
        { leaveId: LeaveId, reason: 'Rejected by admin' },
        this.httpOptions);
    }
  }

  // Finding employee with employee Id
  FindEmployee(empId: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.backendUrl}/employee/${empId}`, this.httpOptions);
  }

  //checking leave before punching in 
  checkLeaveDateBeforePunchIn(empId: string): Observable<Object> {
    return this.http.get(`${this.backendUrl}/leave/employee/${empId}`, this.httpOptions);
  }

  cancelLeave(leaveId: number): Observable<Object> {
    console.log(leaveId);
    return this.http.post(`${this.backendUrl}/leave/reject`,
      { leaveId: leaveId, reason: 'Cancelled by employee' },
      this.httpOptions);
  }
}

