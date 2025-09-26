import { activeCustomerCount, customerCount, customersSignal, filteredCustomers, querySignal } from './customer.state';

describe('customer signals', () => {
  beforeEach(() => {
    customersSignal.set([
      { id: 1, name: 'Acme', email: 'a@acme.com', active: true },
      { id: 2, name: 'Beta', email: 'b@beta.io', active: false }
    ]);
    querySignal.set('');
  });

  it('counts all customers', () => expect(customerCount()).toBe(2));
  it('counts active customers', () => expect(activeCustomerCount()).toBe(1));
  it('filters by query', () => {
    querySignal.set('beta');
    expect(filteredCustomers().length).toBe(1);
  });
});
