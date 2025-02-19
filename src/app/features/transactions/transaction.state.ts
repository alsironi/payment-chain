import { computed, signal } from '@angular/core';
import { Transaction, TransactionStatus } from '../../core/models/transaction.model';

export const transactionsSignal = signal<Transaction[]>([]);
export const txLoadingSignal = signal(false);
export const txErrorSignal = signal('');
export const statusFilterSignal = signal<TransactionStatus | ''>('');
export const transactionCount = computed(() => transactionsSignal().length);
export const settledCount = computed(() => transactionsSignal().filter((t) => t.status === 'settled').length);

export const transactionsByStatus = computed(() => {
  const status = statusFilterSignal();
  if (!status) return transactionsSignal();
  return transactionsSignal().filter((t) => t.status === status);
});
