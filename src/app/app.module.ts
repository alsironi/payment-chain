import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HttpErrorInterceptor } from './core/interceptors/http-error.interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { MaterialSharedModule } from './shared/material.module';
import { MoneyPipe } from './shared/pipes/money.pipe';
import { AppComponent } from './app.component';
import { CustomerListComponent } from './features/customers/customer-list.component';
import { CustomerDetailComponent } from './features/customers/customer-detail.component';
import { CustomerFormComponent } from './features/customers/customer-form.component';
import { ProductListComponent } from './features/products/product-list.component';
import { ProductFormComponent } from './features/products/product-form.component';
import { ProductDetailComponent } from './features/products/product-detail.component';
import { TransactionListComponent } from './features/transactions/transaction-list.component';
import { TransactionFormComponent } from './features/transactions/transaction-form.component';
import { TransactionDetailComponent } from './features/transactions/transaction-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    CustomerListComponent,
    CustomerDetailComponent,
    CustomerFormComponent,
    ProductListComponent,
    ProductFormComponent,
    ProductDetailComponent,
    TransactionListComponent,
    TransactionFormComponent,
    TransactionDetailComponent,
    MoneyPipe
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    MaterialSharedModule
  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule {}
