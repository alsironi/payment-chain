import { createCustomerDraft } from './customer.defaults';

describe('createCustomerDraft', () => {
  it('returns empty active draft', () => {
    const draft = createCustomerDraft();
    expect(draft.active).toBeTrue();
    expect(draft.name).toBe('');
    expect(draft.email).toBe('');
  });
});
