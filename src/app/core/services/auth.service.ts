import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { safeLocalStorageGet, safeLocalStorageRemove, safeLocalStorageSet } from '../../shared/utils/platform';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly key = 'pc_access_token';
  private readonly loggedIn$ = new BehaviorSubject<boolean>(!!safeLocalStorageGet(this.key));

  login(username: string, password: string): Observable<{ accessToken: string }> {
    return this.http
      .post<{ accessToken: string }>(`${environment.apiBaseUrl}/auth/login`, { username, password })
      .pipe(tap((res) => {
        safeLocalStorageSet(this.key, res.accessToken);
        this.loggedIn$.next(true);
      }));
  }

  logout(): void {
    safeLocalStorageRemove(this.key);
    this.loggedIn$.next(false);
  }

  token(): string | null {
    return safeLocalStorageGet(this.key);
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  loginAsDemo(): Observable<boolean> {
    safeLocalStorageSet(this.key, 'demo-token');
    this.loggedIn$.next(true);
    return of(true);
  }
}
