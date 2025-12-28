import {Component, computed, inject, signal} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-manage-users',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css',
})
export class ManageUsers {
  applyForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true }),
    lastName: new FormControl('', { nonNullable: true }),
  });

  private formValue = toSignal(
    this.applyForm.valueChanges,
    { initialValue: this.applyForm.getRawValue() }
  );

  firstNameSignal = computed(() => this.formValue().firstName);
  lastNameSignal  = computed(() => this.formValue().lastName);
  isDirty   = computed(() => this.applyForm.dirty);
}
