import { Customer } from '../../core/models/customer.model';

export function filterByEmailDomain(customers: Customer[], domain: string): Customer[] {
  const d = domain.trim().toLowerCase().replace(/^@/, '');
  if (!d) return customers;
  return customers.filter((c) => c.email.toLowerCase().endsWith('@' + d));
}
