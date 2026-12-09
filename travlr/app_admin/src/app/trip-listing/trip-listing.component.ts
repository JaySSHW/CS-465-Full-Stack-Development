import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripDataService } from '../services/trip-data.service';
import { TripCard } from '../trip-card/trip-card.component';
import { RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  imports: [CommonModule, TripCard, RouterLink],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.component.css',
  templateUrl: './trip-listing.component.html',
})
export class TripListing implements OnInit {
  trips: Array<any> = [];

  constructor(
    private tripDataService: TripDataService,
    private cdr: ChangeDetectorRef,
    private authenticationService: AuthenticationService
  ) { }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error retrieving trips:', error);
      }
    });
  }
}