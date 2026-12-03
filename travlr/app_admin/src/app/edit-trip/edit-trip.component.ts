import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTrip implements OnInit {

  editForm;
  tripCode: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripDataService
  ) {
    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (data) => {
        const trip = data[0];

        this.editForm.patchValue({
          code: trip.code,
          name: trip.name,
          length: trip.length,
          start: trip.start.substring(0, 10),
          resort: trip.resort,
          perPerson: trip.perPerson,
          image: trip.image,
          description: trip.description
        });
      },
      error: (error) => {
        console.error('Error retrieving trip:', error);
      }
    });
  }

  public onSubmit(): void {
  if (this.editForm.valid) {
    this.tripDataService.updateTrip(
      this.tripCode,
      this.editForm.getRawValue()
    ).subscribe({
      next: (data) => {
        console.log('Trip updated successfully:', data);
        this.router.navigate(['']);
      },
      error: (error) => {
        console.error('Error updating trip:', error);
      }
    });
  }
}
}