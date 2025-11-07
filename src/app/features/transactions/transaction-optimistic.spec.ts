import { patchStatusLocal } from './transaction-optimistic';

describe('patchStatusLocal', () => {
  it('updates matching row', () => {
    const list = [
      { id: 1, reference: 'T1', customerId: 1, productId: 1, amount: 10, currency: 'EUR', status: 'pending' as const }
    ];
    expect(patchStatusLocal(list, 1, 'settled')[0].status).toBe('settled');
  });
});
