export const environment = {
  production: false,
  cognito: {
    authority: 'YOUR_COGNITO_AUTHORITY',
    redirectUrl: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    clientId: 'YOUR_COGNITO_CLIENT_ID',
    scope: 'openid profile email',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
  }
};
