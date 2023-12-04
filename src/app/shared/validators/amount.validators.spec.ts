import { FormControl } from '@angular/forms';
import { amountPositive } from './amount.validators';

describe('amountPositive', () => {
  it('rejects zero and negative', () => {
    expect(amountPositive()(new FormControl(0))).toEqual({ amountPositive: true });
    expect(amountPositive()(new FormControl(-1))).toEqual({ amountPositive: true });
  });

  it('accepts positive amounts', () => {
    expect(amountPositive()(new FormControl(12.5))).toBeNull();
  });
});
