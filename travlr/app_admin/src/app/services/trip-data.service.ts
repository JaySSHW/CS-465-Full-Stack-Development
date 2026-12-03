import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  public getTrips(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBaseUrl + '/trips');
  }
  public addTrip(trip: any): Observable<any> {
  return this.http.post<any>(this.apiBaseUrl + '/trips', trip);
  }

  public getTrip(tripCode: string): Observable<any> {
  return this.http.get<any>(
    this.apiBaseUrl + '/trips/' + tripCode
  );
}

public updateTrip(tripCode: string, trip: any): Observable<any> {
  return this.http.put<any>(
    this.apiBaseUrl + '/trips/' + tripCode, trip
  );
}

public deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete<any>(
        this.apiBaseUrl + '/trips/' + tripCode
    );
}
}
