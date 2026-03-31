import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WindowRefService } from './window-ref.service';

describe('WindowRefService', () => {
  it('exposes window in browser', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });
    const ref = TestBed.inject(WindowRefService);
    expect(ref.nativeWindow).toBeTruthy();
  });

  it('returns null on server platform', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const ref = TestBed.inject(WindowRefService);
    expect(ref.nativeWindow).toBeNull();
  });
});
