import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { RegisterRequest } from '../models/register-request';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private api = environment.apiUrl + '/users';

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.api}/login`,
      request
    );

  }

  register(request: RegisterRequest): Observable<any> {

    return this.http.post(
      `${this.api}/register`,
      request
    );

  }

  saveUser(login: LoginResponse): void {

    localStorage.setItem('token', login.token);
    localStorage.setItem('userId', login.id.toString());
    localStorage.setItem('role', login.role);

    localStorage.setItem('fullName', login.fullName ?? '');
    localStorage.setItem('email', login.email ?? '');
    localStorage.setItem('phoneNumber', login.phoneNumber ?? '');
    localStorage.setItem('organizationName', login.organizationName ?? '');
    localStorage.setItem('address', login.address ?? '');
    localStorage.setItem('city', login.city ?? '');
    localStorage.setItem('pincode', login.pincode ?? '');

  }

  getProfile(userId: number): Observable<any> {

    return this.http.get(`${this.api}/${userId}`);

  }

  updateProfile(userId: number, request: any): Observable<any> {

    return this.http.put(
      `${this.api}/${userId}`,
      request
    );

  }

  logout(): void {

    localStorage.clear();

  }

  isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }

}