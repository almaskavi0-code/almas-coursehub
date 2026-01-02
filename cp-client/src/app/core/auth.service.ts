import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn(): boolean {
  const token = localStorage.getItem('cp_token');
  return !!token;
}

  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient) {}

  register(payload: RegisterPayload): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, payload);
  }

  login(payload: LoginPayload): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, payload);
  }

  verifyEmail(token: string) {
  return this.http.get(`${this.apiUrl}/verify-email`, {
    params: { token },
  });
}
getToken() {
  return localStorage.getItem('cp_token');
}

updateProfile(data: { name?: string; email?: string }): Observable<any> {
  const token = localStorage.getItem('cp_token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });
  return this.http.put(`http://localhost:5000/api/user/update-profile`, data, {
    headers,
  });
}

changePassword(data: {
  currentPassword: string;
  newPassword: string;
}): Observable<any> {
  const token = localStorage.getItem('cp_token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });
  return this.http.put(`http://localhost:5000/api/user/change-password`, data, {
    headers,
  });
}


}

