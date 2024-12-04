import { MoneyPipe } from './money.pipe';

describe('MoneyPipe', () => {
  const pipe = new MoneyPipe();
  it('formats EUR', () => expect(pipe.transform(12.5, 'EUR')).toContain('12'));
});
