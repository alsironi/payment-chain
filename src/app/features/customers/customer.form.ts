import { FormControl, FormGroup, Validators } from '@angular/forms';

export type CustomerFormGroup = FormGroup<{
  name: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  active: FormControl<boolean>;
}>;

export function createCustomerForm(): CustomerFormGroup {
  return new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true }),
    active: new FormControl(true, { nonNullable: true })
  });
}
