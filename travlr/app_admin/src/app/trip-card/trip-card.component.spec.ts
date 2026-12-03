import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TripCard } from './trip-card.component';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;

  const mockTrip = {
    code: 'TRTEST',
    name: 'Mock Reef Trip',
    length: '7 Nights',
    start: '2027-09-01',
    resort: 'Mock Reef Resort',
    perPerson: '$2,000',
    image: 'reef1.jpg',
    description: 'Mock trip used for functional testing.'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCard],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('trip', mockTrip);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should receive mock trip data', () => {
    expect(component.trip.code).toBe('TRTEST');
    expect(component.trip.name).toBe('Mock Reef Trip');
  });

  it('should display the trip name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Mock Reef Trip');
  });

  it('should display the resort name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Mock Reef Resort');
  });

  it('should display the trip price', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('$2,000');
  });

  it('should display the trip length', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('7 Nights');
  });

  it('should display the trip description', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Mock trip used for functional testing.');
  });

  it('should display the Edit Trip button', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Edit Trip');
  });

  it('should display the Delete Trip button', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Delete Trip');
  });
});
