import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth-service';
import { User } from './user';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return authenticated status from user info', () => {
    const mockUser: User = {
      role: 'admin',
      name: 'Admin',
      email: 'admin@test.com',
      authenticated: true
    };

    let result: boolean | undefined;
    service.isUserAuthenticated().subscribe(isAuthenticated => {
      result = isAuthenticated;
    });

    const req = httpMock.expectOne('http://localhost:8080/isAuthenticated');
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);

    expect(result).toBe(true);
  });
});
