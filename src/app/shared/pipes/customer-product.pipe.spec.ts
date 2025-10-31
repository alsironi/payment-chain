import { CustomerProductPipe } from './customer-product.pipe';

describe('CustomerProductPipe', () => {
  const pipe = new CustomerProductPipe();
  it('formats id', () => expect(pipe.transform(3)).toBe('Customer #3'));
  it('handles missing', () => expect(pipe.transform(null)).toBe('Unassigned'));
});
