import { Component, OnInit, ViewChild } from "@angular/core";
import {
  NgForm,
  MaxLengthValidator,
  FormGroup,
  FormControl,
} from "@angular/forms";
import { validateHorizontalPosition } from "@angular/cdk/overlay";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material";
import { loginModel } from "../model/Login.model";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Employee } from "../model/Register.model";
import { HttpService } from "../service/http.service";
import { EmployeeService } from "../service/employee.service";
import { EmployeeProfileModel } from "../model/EmployeeProfile.model";
import { CookieService } from "ngx-cookie-service";
@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent implements OnInit {
  //---------------------------------------------default methods--------------------------------------------------------------------------
  ngOnInit() {
    if (this.Cookie.get("stayLoggedIn") == "true") {
      this.user.username = this.Cookie.get("username");
      this.user.password = this.Cookie.get("password");
      this.LoginCheck();
    }
  }
  constructor(
    public router: Router,
    public DialogRef: MatDialogRef<LoginComponent>,
    public http: HttpClient,
    public HttpMethods: HttpService,
    public empService: EmployeeService,
    public Cookie: CookieService
  ) {}
  //---------------------------------------------default methods/-------------------------------------------------------------------------
  expireDate = new Date();
  RegistrationName;
  //creating instances of model for dataBinding
  user = new loginModel();
  employee = new Employee();
  empd = new Employee();
  employeeProfile = new EmployeeProfileModel();

  // boolean implementations and ui formatting
  errorCode: string;
  CheckNameStatus = false;
  usernameStatus = false;
  stayLoggedIn;
  loginStatus: boolean = true;
  registerStatus = true;
  registerLoginStatus = false;
  SignInStatus = true;
  loginButton = "Sign in";
  defaultGender = "Male";
  defaultDepartment = "CSE";
  retypedPassword: string;
  retypePasswordStatus = false;
  loginSuccessfulStatus: any;
  incorrectDetails: boolean = false;
  EmailValid: any = true;
  @ViewChild("f", { static: false }) LoginForm: NgForm;
  @ViewChild("r", { static: false }) RegisterForm: NgForm;

  // after submitting the login form
  onSubmit() {
    this.retypedPassword = this.LoginForm.value.retypePassword;
    if (
      this.validate(this.retypedPassword, this.LoginForm.value.password) ||
      this.SignInStatus
    ) {
      this.retypePasswordStatus = false;
      this.user.username = this.LoginForm.value.username;
      this.user.password = this.LoginForm.value.password;
      if (this.registerLoginStatus == true) {
        // this.CreateEmployeeLoginDetails();
        // this.onHome();
        this.CheckUsername();
      } else {
        console.log(this.user);
        this.LoginCheck();
      }
    }
  }
  randomString(length, chars) {
    var result = "";
    for (var i = length; i > 0; --i)
      result += chars[Math.floor(Math.random() * chars.length)];
    return result;
  }
  rString = this.randomString(
    15,
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
  );

  //for saving login details for new user
  onLoginRegister() {
    console.log(this.user);
    this.CreateEmployeeLoginDetails();
  }

  onHome() {
    this.DialogRef.close();
    this.router.navigate(["home"]);
  }

  onRegister() {
    if ((this.loginStatus = true)) {
      this.loginStatus = false;
    } else {
      this.loginStatus == true;
    }
  }

  //after submitting employee personal details
  onSubmitRegister() {
    this.CheckName();
  }

  // validator function for retypePassword
  validate(retype: string, pass: string) {
    if (retype == pass) {
      return true;
    } else {
      this.retypePasswordStatus = true;
      return false;
    }
  }

  CheckName() {
    this.CreateUppercaseName(this.employee.name);
    console.log(this.RegistrationName);
    this.HttpMethods.CheckName(
      this.RegistrationName,
      this.employee.Department,
      this.employee.Designation
    ).subscribe((res) => {
      // res.exists = true means name already exists, false means we can create
      if (res["exists"] == false) {
        this.CreateEmployee();
      } else {
        this.CheckNameStatus = true;
        console.log("Employee with this name and designation already exists!");
      }
    });
  } // ---------------------------------------------Interacting with http service ----------------------------------------------------------------------

  //for saving employee details in database
  CreateEmployee() {
    this.HttpMethods.CreateEmployee(this.employee).subscribe((res) => {
      console.log(res);
      // res should have message and employee object
      if (res["message"] && res["employee"]) {
        // Capture the employee ID for later use in login details
        this.employee.userid = res["employee"]._id || res["employee"].userid;
        console.log("Employee created with ID: " + this.employee.userid);
        this.loginStatus = true;
        this.SignInStatus = false;
        this.registerStatus = false;
        this.registerLoginStatus = true;
        this.loginButton = "Register";
      } else {
        console.log("Error creating employee: " + JSON.stringify(res));
        this.CheckNameStatus = true;
      }
    }),
      (err) => {
        alert("an error occurred while sending request !");
      };
  }
  CheckUsername() {
    this.HttpMethods.checkUsername(this.user.username).subscribe((res) => {
      console.log("username check response: " + JSON.stringify(res));
      // res.exists = false means username is available
      if (res["exists"] == false) {
        this.CreateEmployeeLoginDetails();
      } else {
        this.usernameStatus = true;
        console.log("username already existing !");
      }
    });
  }
  //for saving employee login details in database
  CreateEmployeeLoginDetails() {
    this.expireDate.setDate(this.expireDate.getDate() + 365);
    this.user.HashCode = this.rString;
    this.Cookie.set("username", this.user.username, this.expireDate);
    this.Cookie.set("password", this.user.password, this.expireDate);
    this.Cookie.set("HashCode", this.user.HashCode, this.expireDate);
    // Add userid to the request
    const loginData = {
      username: this.user.username,
      password: this.user.password,
      userId: this.employee.userid,
      HashCode: this.user.HashCode,
    };
    console.log("Creating login details for employee: " + this.employee.userid);
    this.HttpMethods.CreateEmployeeLoginDetails(loginData).subscribe((res) => {
      console.log("Employee login details created !");
      alert(
        "Registration Successful! You can now login with your credentials."
      );
      this.GetEmployee();
      // Keep dialog open instead of auto-closing - user can close it manually or login
    }),
      (err) => {
        alert("an error occurred while sending request !");
      };
  }
  showDetails(employee: Employee) {
    console.log("in show Details->" + employee);
    this.onHome();
  }
  LoginCheck() {
    this.expireDate.setDate(this.expireDate.getDate() + 365);
    this.HttpMethods.LoginCheck(this.user).subscribe(
      (res) => {
        console.log("Login response:", res);
        // Backend returns {message, token, userId} on success
        if (res && res["token"]) {
          console.log("Login successful!");
          this.loginSuccessfulStatus = true;
          this.Cookie.set("username", this.user.username);
          this.Cookie.set("password", this.user.password);
          this.Cookie.set("token", res["token"]);
          this.Cookie.set("userId", res["userId"]);
          this.GetEmployee();
          if (this.stayLoggedIn != null) {
            this.Cookie.set(
              "stayLoggedIn",
              this.stayLoggedIn.toString(),
              this.expireDate
            );
          }
        } else {
          console.log("No token in response");
          this.incorrectDetails = true;
        }
      },
      (err) => {
        console.log("Login error:", err);
        this.incorrectDetails = true;
      }
    );
  }

  GetEmployee() {
    this.HttpMethods.GetEmployee(this.user).subscribe((res) => {
      this.empd = res;
      console.log("Employee fetched:", this.empd);
      this.empService.pushEmployee(this.empd);
      // Skip GetImage() for now - image functionality not implemented in Node.js backend yet
      this.GetImage();
    });
  }
  //for getting the user image
  GetImage() {
    // Image path functionality not yet implemented in Node.js backend
    // Proceed to home directly
    console.log("Proceeding to home page");
    this.onHome();
  }
  //Converting Employee Name to UpperCase and without spaces
  CreateUppercaseName(name: String) {
    this.RegistrationName = name.toUpperCase();
    this.RegistrationName = this.RegistrationName.replace(/\s/g, "");
  } //---------------------------------Interacting with http service/-------------------------------------------------------------
}
