import {CanActivateFn, RedirectCommand, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from './shared/auth-service';
import {map} from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const authService = inject(AuthService);
  return authService.isUserAuthenticated().pipe(
    map(isAuthenticated => {
      if (!isAuthenticated) {
        authService.login();
        return false;
      }
      return true;
    })
  );
};
