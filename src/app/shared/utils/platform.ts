import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

export function isBrowser(): boolean {
  return isPlatformBrowser(inject(PLATFORM_ID));
}

export function safeLocalStorageGet(key: string): string | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem(key);
}

export function safeLocalStorageSet(key: string, value: string): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(key, value);
}

export function safeLocalStorageRemove(key: string): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(key);
}
