export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  active: boolean;
  createdAt?: string;
}
export type CustomerPayload = Omit<Customer, 'id' | 'createdAt'>;
