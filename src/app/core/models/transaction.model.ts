export type TransactionStatus = 'pending' | 'settled' | 'failed' | 'cancelled';

export interface Transaction {
  id: number;
  reference: string;
  customerId: number;
  productId: number;
  amount: number;
  currency: string;
  status: TransactionStatus;
  createdAt?: string;
}
export type TransactionPayload = Omit<Transaction, 'id' | 'createdAt'>;
