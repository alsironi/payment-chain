import { removeLocal, upsertLocal } from './customer-optimistic';

describe('customer-optimistic', () => {
  const sample = [
    { id: 1, name: 'A', email: 'a@x.com', active: true },
    { id: 2, name: 'B', email: 'b@x.com', active: true }
  ];

  it('removes by id', () => expect(removeLocal(sample, 1).length).toBe(1));
  it('upserts existing', () => {
    const next = upsertLocal(sample, { ...sample[0], name: 'AA' });
    expect(next[0].name).toBe('AA');
  });
});
