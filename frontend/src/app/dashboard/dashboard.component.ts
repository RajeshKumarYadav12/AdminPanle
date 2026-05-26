import { Component, OnInit } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { UserService } from "../services/user.service";
import { ToastService } from "../services/toast.service";
import { User } from "../models/user.model";
import { DocumentRecord } from "../models/record.model";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  records: DocumentRecord[] = [];
  isLoading = true;
  displayedColumns: string[] = ["id", "documentName", "status", "accessLevel"];
  pageSize = 5;
  currentPage = 1;

  // Modal properties
  showStatusModal = false;
  selectedRecord: DocumentRecord | null = null;
  availableStatuses: ("Pending" | "Approved" | "Rejected")[] = [
    "Pending",
    "Approved",
    "Rejected",
  ];
  selectedStatus: "Pending" | "Approved" | "Rejected" = "Pending";

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    this.userService.getDashboardRecords().subscribe({
      next: (records: any) => {
        this.records = records;
        this.isLoading = false;
      },
      error: (error: any) => {
        this.toastService.showError("Failed to load records");
        this.isLoading = false;
      },
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case "Approved":
        return "#4CAF50";
      case "Pending":
        return "#FF9800";
      case "Rejected":
        return "#f44336";
      default:
        return "#999";
    }
  }

  get paginatedRecords(): DocumentRecord[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.records.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.records.length / this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  searchRecords(searchTerm: string): void {
    if (!searchTerm) {
      this.loadDashboardData();
    } else {
      this.records = this.records.filter(
        (record) =>
          record.documentName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          record.status.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
  }

  getInitial(): string {
    if (this.user?.name) {
      return this.user.name.charAt(0).toUpperCase();
    }
    return "?";
  }

  updateRecordStatus(record: DocumentRecord): void {
    this.selectedRecord = record;
    this.selectedStatus = record.status;
    this.showStatusModal = true;
  }

  openStatusModal(record: DocumentRecord): void {
    this.selectedRecord = record;
    this.selectedStatus = record.status;
    this.showStatusModal = true;
  }

  closeStatusModal(): void {
    this.showStatusModal = false;
    this.selectedRecord = null;
    this.selectedStatus = "Pending";
  }

  confirmStatusUpdate(): void {
    if (!this.selectedRecord || !this.selectedStatus) {
      return;
    }

    this.userService
      .updateRecordStatus(this.selectedRecord._id, this.selectedStatus)
      .subscribe({
        next: (response: any) => {
          this.selectedRecord!.status = this.selectedStatus;
          this.toastService.showSuccess(
            `Record status updated to ${this.selectedStatus}`,
          );
          this.closeStatusModal();
        },
        error: (error: any) => {
          this.toastService.showError("Failed to update record status");
        },
      });
  }
}
