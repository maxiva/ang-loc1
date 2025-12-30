import { Injectable, inject } from '@angular/core';
import {HousingLocationInfo} from './housinglocation';
import { HttpClient } from '@angular/common/http';
import {Observable, shareReplay, tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/locations';
  private housingColations$!: Observable<HousingLocationInfo[]>;

  getAllHousingLocation(): Observable<HousingLocationInfo[]>{
    if (!this.housingColations$) {
      console.log('HTP request to server');
      this.housingColations$ = this.http.get<HousingLocationInfo[]>(this.url).pipe(
        tap(() => console.log('call backend')),
        shareReplay(1)
      );
    }
    return this.housingColations$;
}

  getHousingLocationById(id: number): Observable<HousingLocationInfo | undefined> {
    return this.http.get<HousingLocationInfo>(`${this.url}/${id}`);
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(`Home data recieved ${firstName} for ${lastName} and email=${email}`);
  }
}
