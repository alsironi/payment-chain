import { computed, signal } from '@angular/core';
import { Customer } from '../../core/models/customer.model';

export const customersSignal = signal<Customer[]>([]);
export const loadingSignal = signal(false);
export const errorSignal = signal('');
export const querySignal = signal('');
export const customerCount = computed(() => customersSignal().length);
export const activeCustomerCount = computed(() => customersSignal().filter((c) => c.active).length);
