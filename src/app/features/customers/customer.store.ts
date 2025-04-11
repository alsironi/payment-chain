import { Injectable, computed } from '@angular/core';
import { Customer } from '../../core/models/customer.model';
import { customerCount, customersSignal, errorSignal, loadingSignal } from './customer.state';

@Injectable({ providedIn: 'root' })
export class CustomerStore {
  readonly items = customersSignal;
  readonly count = customerCount;
  readonly loading = loadingSignal;
  readonly error = errorSignal;
  readonly hasItems = computed(() => this.count() > 0);

  setAll(customers: Customer[]): void {
    customersSignal.set(customers);
  }
}
