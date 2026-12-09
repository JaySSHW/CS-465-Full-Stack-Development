import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './authentication.service';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authenticationService: AuthenticationService
  ) { }

  // Create authorization headers using the stored JWT
  private getAuthHeaders(): HttpHeaders {
    const token = this.authenticationService.getToken();

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // Retrieve all trips
  public getTrips(): Observable<any[]> {
    return this.http.get<any[]>(
      this.apiBaseUrl + '/trips'
    );
  }

  // Add a new trip
  public addTrip(trip: any): Observable<any> {
    return this.http.post<any>(
      this.apiBaseUrl + '/trips',
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // Retrieve a specific trip
  public getTrip(tripCode: string): Observable<any> {
    return this.http.get<any>(
      this.apiBaseUrl + '/trips/' + tripCode
    );
  }

  // Update an existing trip
  public updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put<any>(
      this.apiBaseUrl + '/trips/' + tripCode,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // Delete an existing trip
  public deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete<any>(
      this.apiBaseUrl + '/trips/' + tripCode,
      { headers: this.getAuthHeaders() }
    );
  }
}