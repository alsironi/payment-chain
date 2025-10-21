import { toUserMessage } from './error-message';

describe('toUserMessage', () => {
  it('prefers userMessage', () => expect(toUserMessage({ userMessage: 'Nope' })).toBe('Nope'));
  it('falls back', () => expect(toUserMessage(null, 'X')).toBe('X'));
});
