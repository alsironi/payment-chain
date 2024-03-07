import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Transaction, TransactionPayload } from '../../core/models/transaction.model';
import { amountPositive } from '../../shared/validators/amount.validators';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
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
