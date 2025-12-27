import { Injectable, inject } from '@angular/core';
import {HousingLocationInfo} from './housinglocation';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/locations';

  getAllHousingLocation(): Observable<HousingLocationInfo[]>{
    return this.http.get<HousingLocationInfo[]>(this.url);
}

  getHousingLocationById(id: number): Observable<HousingLocationInfo | undefined> {
    return this.http.get<HousingLocationInfo>(`${this.url}/${id}`);
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(`Home data recieved ${firstName} for ${lastName} and email=${email}`);
  }
}
