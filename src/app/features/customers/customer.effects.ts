import { effect } from '@angular/core';
import { customerCount, loadingSignal, querySignal } from './customer.state';

export function registerCustomerTelemetry(log: (line: string) => void): void {
  effect(() => {
    log(`q=${querySignal()} count=${customerCount()} loading=${loadingSignal()}`);
  });
}
