import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { User } from "../models/user.model";
import { DocumentRecord } from "../models/record.model";

@Injectable({
  providedIn: "root",
})
export class UserService {
  private apiUrl = "http://localhost:5000/api/users";

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  updateUser(id: string, user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/profile`);
  }

  getDashboardRecords(): Observable<DocumentRecord[]> {
    return this.http.get<DocumentRecord[]>(`${this.apiUrl}/records`);
  }

  updateRecordStatus(recordId: string, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/records/${recordId}`, { status });
  }
}
