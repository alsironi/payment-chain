import { CommonModule } from '@angular/common';
import { Component, OnChanges, SimpleChanges, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Customer, CustomerPayload } from '../../core/models/customer.model';
import { createCustomerDraft } from './customer.defaults';
import { createCustomerForm } from './customer.form';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatInputModule],
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent implements OnChanges {
  readonly customer = input<Customer | null>(null);
  readonly save = output<CustomerPayload>();
  readonly cancel = output<void>();
  form = createCustomerForm();

  ngOnChanges(_changes: SimpleChanges): void {
    const current = this.customer();
    if (current) this.form.patchValue(current);
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.save.emit(this.form.getRawValue());
  }

  reset(): void {
    this.form.reset(createCustomerDraft());
  }
}

