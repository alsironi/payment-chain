import { CustomerPayload } from '../../core/models/customer.model';

export function createCustomerDraft(): CustomerPayload {
  return { name: '', email: '', phone: '', active: true };
}
