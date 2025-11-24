import { Injectable, inject } from '@angular/core';
import { CustomerService } from './customer.service';
import { ProductService } from './product.service';
import { TransactionService } from './transaction.service';

@Injectable({ providedIn: 'root' })
export class ResourceFacade {
  private readonly customers = inject(CustomerService);
  private readonly products = inject(ProductService);
  private readonly transactions = inject(TransactionService);

  listCustomers(search?: string) {
    return this.customers.getAll(search);
  }

  listProducts(search?: string) {
    return this.products.getAll(search);
  }

  listTransactions() {
    return this.transactions.getAll();
  }
}
