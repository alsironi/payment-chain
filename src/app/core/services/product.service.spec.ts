import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads product by id', () => {
    service.getById(9).subscribe((p) => expect(p.code).toBe('CARD'));
    const req = http.expectOne(`${environment.apiBaseUrl}/products/9`);
    req.flush({ id: 9, name: 'Card', code: 'CARD', price: 12, currency: 'EUR', active: true });
  });
});
