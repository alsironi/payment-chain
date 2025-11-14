import { filteredProducts, productQuerySignal, productsSignal } from './product.state';

describe('product signals', () => {
  beforeEach(() => {
    productsSignal.set([
      { id: 1, name: 'Card', code: 'CARD', price: 1, currency: 'EUR', active: true },
      { id: 2, name: 'Loan', code: 'LOAN', price: 2, currency: 'EUR', active: true }
    ]);
    productQuerySignal.set('');
  });

  it('filters by code', () => {
    productQuerySignal.set('loan');
    expect(filteredProducts().length).toBe(1);
  });
});
