import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(
    private httpClient: HttpClient,
    private authService: AuthService
  ) {}

  // getUserProfile() {
  //   //without using Interceptor
  //   const reqHeader = new HttpHeaders({
  //     Authorization: 'Bearer ' + this.authService.getToken(),
  //   });

  //   return this.httpClient.get(
  //     environment.apiBaseUrl + '/Account/GetUserProfile',
  //     { headers: reqHeader }
  //   );
  // }

  getUserProfile() {
    //with using AuthInterceptor that we created
    // and registered provideHttpClient(withInterceptors([authInterceptor])), in app.config.ts
    return this.httpClient.get(
      environment.apiBaseUrl + '/Account/GetUserProfile'
    );
  }
}
