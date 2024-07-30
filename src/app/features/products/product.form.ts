import { FormControl, FormGroup, Validators } from '@angular/forms';

export type ProductFormGroup = FormGroup<{
  name: FormControl<string>;
  code: FormControl<string>;
  price: FormControl<number>;
  currency: FormControl<string>;
  active: FormControl<boolean>;
  customerId: FormControl<number | null>;
}>;

export function createProductForm(): ProductFormGroup {
  return new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    code: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    price: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
    currency: new FormControl('EUR', { nonNullable: true, validators: [Validators.required] }),
    active: new FormControl(true, { nonNullable: true }),
    customerId: new FormControl<number | null>(null)
  });
}
