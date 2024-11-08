import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { TransactionService } from './transaction.service';

describe('TransactionService', () => {
  let service: TransactionService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(TransactionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('passes status query param', () => {
    service.getAll('settled').subscribe((items) => expect(items.length).toBe(1));
    const req = http.expectOne(`${environment.apiBaseUrl}/transactions?status=settled`);
    req.flush([{ id: 1, reference: 'TX-1', customerId: 1, productId: 2, amount: 10, currency: 'EUR', status: 'settled' }]);
  });
});
