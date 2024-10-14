import { textContains } from './text-filter';

describe('textContains', () => {
  it('matches case-insensitively', () => expect(textContains('Payment Chain', 'pay')).toBeTrue());
  it('treats empty needle as match', () => expect(textContains('x', '')).toBeTrue());
  it('handles null haystack', () => expect(textContains(null, 'a')).toBeFalse());
});
