import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private httpClient: HttpClient) {}

  baseUrl = 'http://localhost:5200/api';

  registerUser(formData: any) {
    return this.httpClient.post(this.baseUrl + '/Account/SignUp', formData);
  }

  signinUser(formData: any) {
    return this.httpClient.post(this.baseUrl + '/Account/SignIn', formData);
  }
}
