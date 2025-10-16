import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    const cliamReq = route.data['cliamReq'] as Function;

    if (cliamReq) {
      const claims = authService.getClaims();

      if (!cliamReq(claims)) {
        router.navigateByUrl('/forbidden');
        return false;
      }
      return true;
    }
    return true;
  } else {
    router.navigateByUrl('/signin');
    return false;
  }
};
