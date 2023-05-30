export interface Product {
  id: number;
  name: string;
  code: string;
  price: number;
  currency: string;
  active: boolean;
  customerId?: number;
}
export type ProductPayload = Omit<Product, 'id'>;
