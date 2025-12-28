import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HousingLocation } from './housing-location';

describe('HousingLocation', () => {
  let component: HousingLocation;
  let fixture: ComponentFixture<HousingLocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HousingLocation],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HousingLocation);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('housingLoc', {
      id: 999,
      name: 'Test Home',
      city: 'Test City',
      state: 'ST',
      photo: 'test.jpg',
      availableUnits: 1,
      wifi: true,
      laundry: true,
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
