import { filterByEmailDomain } from './email-domain.filter';

describe('filterByEmailDomain', () => {
  const rows = [
    { id: 1, name: 'A', email: 'a@acme.com', active: true },
    { id: 2, name: 'B', email: 'b@other.io', active: true }
  ];

  it('filters by domain', () => {
    expect(filterByEmailDomain(rows, 'acme.com').length).toBe(1);
  });

  it('returns all when domain empty', () => {
    expect(filterByEmailDomain(rows, '').length).toBe(2);
  });
});
