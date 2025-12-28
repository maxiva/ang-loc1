import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {HousingLocationInfo} from '../../shared/housinglocation';
import {HousingService} from '../../shared/housing.service';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-details',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  route: ActivatedRoute = inject(ActivatedRoute);
  housingService = inject(HousingService);
  protected housingLocation: HousingLocationInfo | undefined;
  private isSubmitted = false;
  protected applyForm: FormGroup = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),
  });

  constructor() {
    const id = Number(this.route.snapshot.params['id']);
    this.housingService.getHousingLocationById(id).subscribe(housingLocation => {
      this.housingLocation = housingLocation;
    });
  }

  protected submitApplication() {
    this.isSubmitted = true;
    this.housingService.submitApplication(
      this.applyForm.value.firstName ?? '',
      this.applyForm.value.lastName ?? '',
      this.applyForm.value.email ?? '');
  }

  hasUnsavedChanges() {
    return this.applyForm.dirty && !this.isSubmitted;
  }
}
