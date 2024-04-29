import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly key = 'pc_access_token';
  private readonly loggedIn$ = new BehaviorSubject<boolean>(!!localStorage.getItem(this.key));

  login(username: string, password: string): Observable<{ accessToken: string }> {
    return this.http
      .post<{ accessToken: string }>(`${environment.apiBaseUrl}/auth/login`, { username, password })
      .pipe(tap((res) => {
        localStorage.setItem(this.key, res.accessToken);
        this.loggedIn$.next(true);
      }));
  }

  logout(): void {
    localStorage.removeItem(this.key);
    this.loggedIn$.next(false);
  }

  token(): string | null {
    return localStorage.getItem(this.key);
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  /** Dev stub when API auth is unavailable. */
  loginAsDemo(): Observable<boolean> {
    localStorage.setItem(this.key, 'demo-token');
    this.loggedIn$.next(true);
    return of(true);
  }
}
