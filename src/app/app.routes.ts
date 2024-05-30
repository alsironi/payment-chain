import { Routes } from '@angular/router';
import { CustomerListComponent } from './features/customers/customer-list.component';
import { CustomerDetailComponent } from './features/customers/customer-detail.component';
import { ProductListComponent } from './features/products/product-list.component';
import { ProductDetailComponent } from './features/products/product-detail.component';
import { TransactionListComponent } from './features/transactions/transaction-list.component';
import { TransactionDetailComponent } from './features/transactions/transaction-detail.component';
import { authGuardFn } from './core/guards/auth.fn';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'customers' },
  { path: 'customers', component: CustomerListComponent },
  { path: 'customers/:id', component: CustomerDetailComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'transactions', component: TransactionListComponent, canActivate: [authGuardFn] },
  { path: 'transactions/:id', component: TransactionDetailComponent }
];
