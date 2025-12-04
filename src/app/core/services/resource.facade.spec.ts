import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CustomerService } from './customer.service';
import { ProductService } from './product.service';
import { TransactionService } from './transaction.service';
import { ResourceFacade } from './resource.facade';

describe('ResourceFacade', () => {
  it('delegates customer list', () => {
    const customers = jasmine.createSpyObj('CustomerService', ['getAll']);
    customers.getAll.and.returnValue(of([]));
    TestBed.configureTestingModule({
      providers: [
        ResourceFacade,
        { provide: CustomerService, useValue: customers },
        { provide: ProductService, useValue: jasmine.createSpyObj('ProductService', ['getAll']) },
        { provide: TransactionService, useValue: jasmine.createSpyObj('TransactionService', ['getAll']) }
      ]
    });
    TestBed.inject(ResourceFacade).listCustomers().subscribe((items) => expect(items).toEqual([]));
    expect(customers.getAll).toHaveBeenCalled();
  });
});
