import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
  });

  it('sets demo token', () => {
    const auth = TestBed.inject(AuthService);
    auth.loginAsDemo().subscribe((ok) => expect(ok).toBeTrue());
    expect(auth.token()).toBe('demo-token');
  });

  it('clears token on logout', () => {
    const auth = TestBed.inject(AuthService);
    auth.loginAsDemo().subscribe();
    auth.logout();
    expect(auth.token()).toBeNull();
  });
});
