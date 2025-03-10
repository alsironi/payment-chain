import { Customer } from '../../core/models/customer.model';

export function upsertLocal(list: Customer[], customer: Customer): Customer[] {
  const index = list.findIndex((item) => item.id === customer.id);
  if (index === -1) return [...list, customer];
  const next = [...list];
  next[index] = customer;
  return next;
}

export function removeLocal(list: Customer[], id: number): Customer[] {
  return list.filter((item) => item.id !== id);
}
