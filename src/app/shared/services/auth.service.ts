import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TOKEN_KEY } from '../constants';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private httpClient: HttpClient) {}

  registerUser(formData: any) {
    return this.httpClient.post(
      environment.apiBaseUrl + '/Account/SignUp',
      formData
    );
  }

  signinUser(formData: any) {
    return this.httpClient.post(
      environment.apiBaseUrl + '/Account/SignIn',
      formData
    );
  }

  saveToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn() {
    return this.getToken() != null ? true : false;
  }

  deleteToken() {
    localStorage.removeItem(TOKEN_KEY);
  }
}
