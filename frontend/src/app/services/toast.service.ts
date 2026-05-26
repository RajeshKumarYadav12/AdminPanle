import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

@Injectable({
  providedIn: "root",
})
export class ToastService {
  private toastSubject = new Subject<Toast>();
  public toast$ = this.toastSubject.asObservable();

  showSuccess(message: string, duration = 3000): void {
    this.show(message, "success", duration);
  }

  showError(message: string, duration = 3000): void {
    this.show(message, "error", duration);
  }

  showWarning(message: string, duration = 3000): void {
    this.show(message, "warning", duration);
  }

  showInfo(message: string, duration = 3000): void {
    this.show(message, "info", duration);
  }

  private show(
    message: string,
    type: "success" | "error" | "warning" | "info",
    duration = 3000,
  ): void {
    const toast: Toast = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      duration,
    };
    this.toastSubject.next(toast);
  }
}
