import {inject, Injectable} from '@angular/core';
import {Observable, map} from 'rxjs';
import {User} from './user';
import {OidcSecurityService} from 'angular-auth-oidc-client';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private oidcSecurityService = inject(OidcSecurityService);

  isUserAuthenticated(): Observable<boolean> {
    return this.oidcSecurityService.isAuthenticated$.pipe(
      map(({isAuthenticated}) => isAuthenticated)
    );
  }

  getUserInfo(): Observable<User> {
    return this.oidcSecurityService.userData$.pipe(
      map(({userData}) => {
        return {
          name: userData?.name || userData?.nickname || '',
          email: userData?.email || '',
          role: userData?.['cognito:groups']?.[0] || 'user',
          authenticated: !!userData
        } as User;
      })
    );
  }

  login() {
    this.oidcSecurityService.authorize();
  }

  logout() {
    this.oidcSecurityService.logoff().subscribe();
  }
}
