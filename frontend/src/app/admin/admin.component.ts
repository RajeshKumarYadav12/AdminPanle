import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { UserService } from "../services/user.service";
import { ToastService } from "../services/toast.service";
import { User } from "../models/user.model";

@Component({
  selector: "app-admin",
  templateUrl: "./admin.component.html",
  styleUrls: ["./admin.component.scss"],
})
export class AdminComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  isLoading = true;
  showForm = false;
  isEditMode = false;
  editingUserId: string | null = null;
  userForm: FormGroup;
  pageSize = 5;
  currentPage = 1;
  searchTerm = "";

  // Chart data
  chartData: any = {
    labels: ["Admin", "User"],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#667eea", "#764ba2"],
        borderColor: ["#667eea", "#764ba2"],
        borderWidth: 2,
      },
    ],
  };

  chartOptions: any = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private toastService: ToastService,
  ) {
    this.userForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      name: ["", [Validators.required, Validators.minLength(2)]],
      role: ["User", Validators.required],
      isActive: [true],
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (users: any) => {
        this.users = users;
        this.filteredUsers = users;
        this.updateChartData();
        this.isLoading = false;
      },
      error: (error: any) => {
        this.toastService.showError("Failed to load users");
        this.isLoading = false;
      },
    });
  }

  updateChartData(): void {
    const adminCount = this.users.filter((u) => u.role === "Admin").length;
    const userCount = this.users.filter((u) => u.role === "User").length;
    this.chartData.datasets[0].data = [adminCount, userCount];
  }

  openForm(isEdit = false): void {
    this.isEditMode = isEdit;
    if (!isEdit) {
      this.userForm.reset({ role: "User", isActive: true });
    }
    this.showForm = true;
  }

  editUser(user: User): void {
    this.editingUserId = user.id;
    this.userForm.patchValue({
      email: user.email,
      name: user.name,
      role: user.role,
      isActive: user.isActive,
    });
    if (this.isEditMode) {
      this.userForm.get("email")?.disable();
    }
    this.openForm(true);
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.toastService.showError("Please fill all required fields");
      return;
    }

    const userData = this.userForm.value;

    if (this.isEditMode && this.editingUserId) {
      this.userService.updateUser(this.editingUserId, userData).subscribe({
        next: (response: any) => {
          this.toastService.showSuccess("User updated successfully");
          this.loadUsers();
          this.closeForm();
        },
        error: (error: any) => {
          this.toastService.showError(
            error.error.message || "Failed to update user",
          );
        },
      });
    } else {
      this.userService.createUser(userData).subscribe({
        next: (response: any) => {
          this.toastService.showSuccess("User created successfully");
          this.loadUsers();
          this.closeForm();
        },
        error: (error: any) => {
          this.toastService.showError(
            error.error.message || "Failed to create user",
          );
        },
      });
    }
  }

  deleteUser(id: string, name: string): void {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      this.userService.deleteUser(id).subscribe({
        next: (response: any) => {
          this.toastService.showSuccess("User deleted successfully");
          this.loadUsers();
        },
        error: (error: any) => {
          this.toastService.showError("Failed to delete user");
        },
      });
    }
  }

  toggleUserStatus(user: User): void {
    this.userService
      .updateUser(user.id, { isActive: !user.isActive })
      .subscribe({
        next: (response: any) => {
          this.toastService.showSuccess(
            `User ${user.isActive ? "deactivated" : "activated"} successfully`,
          );
          this.loadUsers();
        },
        error: (error: any) => {
          this.toastService.showError("Failed to update user status");
        },
      });
  }

  closeForm(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.editingUserId = null;
    this.userForm.enable();
  }

  searchUsers(term: string): void {
    this.searchTerm = term;
    this.currentPage = 1;
    if (!term) {
      this.filteredUsers = this.users;
    } else {
      this.filteredUsers = this.users.filter(
        (user) =>
          user.name.toLowerCase().includes(term.toLowerCase()) ||
          user.email.toLowerCase().includes(term.toLowerCase()),
      );
    }
  }

  get paginatedUsers(): User[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredUsers.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredUsers.length / this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  get adminCount(): number {
    return this.users.filter((u) => u.role === "Admin").length;
  }

  get userCount(): number {
    return this.users.filter((u) => u.role === "User").length;
  }

  get activeUserCount(): number {
    return this.users.filter((u) => u.isActive).length;
  }
}
