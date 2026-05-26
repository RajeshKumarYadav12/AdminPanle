import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { ToastService } from "../../services/toast.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService,
  ) {
    this.loginForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
    });
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.toastService.showError("Please fill all required fields");
      return;
    }

    this.isLoading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        this.authService.setToken(response.token, response.user);
        this.toastService.showSuccess("Login successful!");
        this.router.navigate(["/dashboard"]);
        this.isLoading = false;
      },
      error: (error: any) => {
        this.toastService.showError(error.error.message || "Login failed");
        this.isLoading = false;
      },
    });
  }

  // Demo credentials
  fillDemoAdmin(): void {
    this.loginForm.patchValue({
      email: "admin@example.com",
      password: "admin123",
    });
  }

  fillDemoUser(): void {
    this.loginForm.patchValue({
      email: "user@example.com",
      password: "user123",
    });
  }
}
