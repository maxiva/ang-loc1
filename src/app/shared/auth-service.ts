import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, map} from 'rxjs';
import {User} from './user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);
  private url = 'http://localhost:8080';
  isUserAuthenticated():Observable<boolean>{
    return this.httpClient.get<User>(`${this.url}/isAuthenticated`).pipe(
      map(user => user.authenticated)
    );
  }
  getUserInfo():Observable<User>{
    return this.httpClient.get<User>(`${this.url}/getUserRole`);
  }
}
