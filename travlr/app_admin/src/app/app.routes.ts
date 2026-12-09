import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: TripListing },
  { path: 'add-trip', component: AddTrip, canActivate: [authGuard] },
  { path: 'edit-trip/:tripCode', component: EditTrip, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent }
];