import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TransactionStatus } from '../../core/models/transaction.model';
import { amountPositive } from '../../shared/validators/amount.validators';

export type TransactionFormGroup = FormGroup<{
  reference: FormControl<string>;
  customerId: FormControl<number>;
  productId: FormControl<number>;
  amount: FormControl<number>;
  currency: FormControl<string>;
  status: FormControl<TransactionStatus>;
}>;

export function createTransactionForm(): TransactionFormGroup {
  return new FormGroup({
    reference: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    customerId: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    productId: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    amount: new FormControl(0, { nonNullable: true, validators: [Validators.required, amountPositive()] }),
    currency: new FormControl('EUR', { nonNullable: true, validators: [Validators.required] }),
    status: new FormControl<TransactionStatus>('pending', { nonNullable: true, validators: [Validators.required] })
  });
}
