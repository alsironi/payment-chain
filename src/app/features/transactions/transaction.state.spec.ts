import { settledCount, statusFilterSignal, transactionCount, transactionsByStatus, transactionsSignal } from './transaction.state';

describe('transaction signals', () => {
  beforeEach(() => {
    transactionsSignal.set([
      { id: 1, reference: 'T1', customerId: 1, productId: 1, amount: 10, currency: 'EUR', status: 'settled' },
      { id: 2, reference: 'T2', customerId: 1, productId: 2, amount: 5, currency: 'EUR', status: 'pending' },
      { id: 3, reference: 'T3', customerId: 2, productId: 2, amount: 1, currency: 'EUR', status: 'failed' }
    ]);
    statusFilterSignal.set('');
  });

  it('counts all', () => expect(transactionCount()).toBe(3));
  it('counts settled', () => expect(settledCount()).toBe(1));
  it('filters pending', () => {
    statusFilterSignal.set('pending');
    expect(transactionsByStatus().map((t) => t.id)).toEqual([2]);
  });
  it('filters failed', () => {
    statusFilterSignal.set('failed');
    expect(transactionsByStatus().length).toBe(1);
  });
});
