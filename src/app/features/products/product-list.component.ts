import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Product, ProductPayload } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { ProductFormComponent } from './product-form.component';
import {
  activeProductCount,
  filteredProducts,
  productCount,
  productErrorSignal,
  productLoadingSignal,
  productQuerySignal,
  productsSignal
} from './product.state';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink, MoneyPipe, ProductFormComponent,
    MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatTableModule, MatSortModule, MatPaginatorModule
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  readonly products = filteredProducts;
  readonly loading = productLoadingSignal;
  readonly error = productErrorSignal;
  readonly count = productCount;
  readonly active = activeProductCount;
  displayedColumns = ['code', 'name', 'customer', 'price', 'active', 'actions'];
  filter = '';
  selected: Product | null = null;
  saving = false;

  constructor(private readonly api: ProductService) {}

  ngOnInit(): void { this.reload(); }

  edit(p: Product): void { this.selected = p; }
  clear(): void { this.selected = null; }

  onSave(payload: ProductPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.reload(); },
      error: () => { this.saving = false; productErrorSignal.set('Save failed'); }
    });
  }

  reload(): void {
    productLoadingSignal.set(true);
    productErrorSignal.set('');
    productQuerySignal.set(this.filter);
    this.api.getAll(this.filter).subscribe({
      next: (items) => { productsSignal.set(items); productLoadingSignal.set(false); },
      error: () => { productErrorSignal.set('Unable to load products'); productLoadingSignal.set(false); }
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => productErrorSignal.set('Delete failed')
    });
  }
}
