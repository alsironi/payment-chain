import { Transaction, TransactionStatus } from '../../core/models/transaction.model';

export function patchStatusLocal(
  list: Transaction[],
  id: number,
  status: TransactionStatus
): Transaction[] {
  return list.map((t) => (t.id === id ? { ...t, status } : t));
}
