import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTrip {

  addForm;

  constructor(
  private formBuilder: FormBuilder,
  private router: Router,
  private tripDataService: TripDataService
) {
    this.addForm = this.formBuilder.group({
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

   public onSubmit(): void {
    if (this.addForm.valid) {
      this.tripDataService.addTrip(this.addForm.value).subscribe({
        next: (data) => {
          console.log('Trip added successfully:', data);
          this.router.navigate(['']);
        },
        error: (error) => {
          console.error('Error adding trip:', error);
        }
      });
    }
  }
}