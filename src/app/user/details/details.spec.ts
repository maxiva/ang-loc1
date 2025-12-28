import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { Details } from './details';

describe('Details', () => {
  let component: Details;
  let fixture: ComponentFixture<Details>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Details],
      providers: [
        provideRouter([]),
        provideHttpClient()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Details);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have unsaved changes when form is dirty', () => {
    component['applyForm'].markAsDirty();
    expect(component.hasUnsavedChanges()).toBe(true);
  });

  it('should not have unsaved changes when form is dirty but submitted', () => {
    component['applyForm'].markAsDirty();
    component['submitApplication']();
    expect(component.hasUnsavedChanges()).toBe(false);
  });
});
