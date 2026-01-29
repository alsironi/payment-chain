import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  let service: CustomerService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(CustomerService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lists customers', () => {
    service.getAll().subscribe((items) => expect(items.length).toBe(1));
    const req = http.expectOne(`${environment.apiBaseUrl}/customers`);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, name: 'Acme', email: 'a@acme.com', active: true }]);
  });

  it('creates a customer', () => {
    const payload = { name: 'Acme', email: 'a@acme.com', active: true };
    service.create(payload).subscribe((c) => expect(c.id).toBe(1));
    const req = http.expectOne(`${environment.apiBaseUrl}/customers`);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 1, ...payload });
  });

  it('deletes a customer', () => {
    service.delete(4).subscribe();
    const req = http.expectOne(`${environment.apiBaseUrl}/customers/4`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('searches with q param', () => {
    service.getAll('acme').subscribe();
    const req = http.expectOne(`${environment.apiBaseUrl}/customers?q=acme`);
    req.flush([]);
  });
});
