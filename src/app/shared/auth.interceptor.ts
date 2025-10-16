import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './services/auth.service';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastrService = inject(ToastrService);

  if (authService.isLoggedIn()) {
    const cloneRequest = req.clone({
      headers: req.headers.set(
        'Authorization',
        'Bearer ' + authService.getToken()
      ),
    });

    return next(cloneRequest).pipe(
      tap({
        error: (err: any) => {
          if (err.status == 401) {
            authService.deleteToken();
            toastrService.info('Please Login again.', 'Token expired!');
            router.navigateByUrl('/signin');
          } else if (err.status == 403) {
            toastrService.error(
              'You are not authorized to perform this action',
              'Unauthorized:'
            );
          }
        },
      })
    );
  } else {
    return next(req);
  }
};
