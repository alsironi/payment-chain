import { settledCount, statusFilterSignal, transactionsByStatus, transactionsSignal } from './transaction.state';

describe('transaction signals', () => {
  beforeEach(() => {
    transactionsSignal.set([
      { id: 1, reference: 'T1', customerId: 1, productId: 1, amount: 10, currency: 'EUR', status: 'settled' },
      { id: 2, reference: 'T2', customerId: 1, productId: 2, amount: 5, currency: 'EUR', status: 'pending' }
    ]);
    statusFilterSignal.set('');
  });

  it('counts settled', () => expect(settledCount()).toBe(1));
  it('filters by status', () => {
    statusFilterSignal.set('pending');
    expect(transactionsByStatus().length).toBe(1);
  });
});
