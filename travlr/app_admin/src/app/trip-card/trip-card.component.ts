import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCard implements OnInit {

  @Input('trip') trip: any;

  constructor(
    private router: Router,
    private tripDataService: TripDataService,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit(): void {
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  public editTrip(): void {
    this.router.navigate(['edit-trip', this.trip.code]);
  }

  public deleteTrip(): void {
    if (!this.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripDataService.deleteTrip(this.trip.code).subscribe({
        next: (data) => {
          console.log('Trip deleted successfully:', data);
          window.location.reload();
        },
        error: (error) => {
          console.error('Error deleting trip:', error);
        }
      });
    }
  }
}