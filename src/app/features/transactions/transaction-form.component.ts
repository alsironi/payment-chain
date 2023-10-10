import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { amountPositive } from '../../shared/validators/amount.validators';
import { Transaction, TransactionPayload } from '../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.css']
})
export class TransactionFormComponent implements OnChanges {
  @Input() transaction: Transaction | null = null;
  @Output() save = new EventEmitter<TransactionPayload>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.group({
    reference: ['', Validators.required],
    customerId: [0, [Validators.required, Validators.min(1)]],
    productId: [0, [Validators.required, Validators.min(1)]],
    amount: [0, [Validators.required, amountPositive()]],
    currency: ['EUR', Validators.required],
    status: ['pending' as const, Validators.required]
  });

  constructor(private readonly fb: FormBuilder) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['transaction'] && this.transaction) this.form.patchValue(this.transaction);
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.save.emit(this.form.getRawValue() as TransactionPayload);
  }
}
