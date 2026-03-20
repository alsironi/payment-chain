import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class WindowRefService {
  private readonly platformId = inject(PLATFORM_ID);

  get nativeWindow(): Window | null {
    return isPlatformBrowser(this.platformId) ? window : null;
  }

  scrollToTop(): void {
    this.nativeWindow?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
