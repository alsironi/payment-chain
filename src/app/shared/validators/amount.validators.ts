import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function amountPositive(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = Number(control.value);
    if (Number.isNaN(value) || value <= 0) return { amountPositive: true };
    return null;
  };
}
