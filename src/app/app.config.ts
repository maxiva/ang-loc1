import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {provideAuth, authInterceptor} from 'angular-auth-oidc-client';
import {environment} from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor()])),
    provideAuth({
      config: {
        authority: environment.cognito.authority,
        redirectUrl: environment.cognito.redirectUrl,
        postLogoutRedirectUri: environment.cognito.postLogoutRedirectUri,
        clientId: environment.cognito.clientId,
        scope: environment.cognito.scope,
        responseType: environment.cognito.responseType,
        silentRenew: environment.cognito.silentRenew,
        useRefreshToken: environment.cognito.useRefreshToken,
      },
    }),
  ]
};
