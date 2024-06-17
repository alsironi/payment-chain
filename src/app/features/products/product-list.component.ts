import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { Product, ProductPayload } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { ProductFormComponent } from './product-form.component';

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
  products: Product[] = [];
  displayedColumns = ['code', 'name', 'customer', 'price', 'active', 'actions'];
  loading = false;
  error = '';
  filter = '';
  selected: Product | null = null;
  saving = false;

  constructor(private readonly api: ProductService) {}

  ngOnInit(): void { this.reload(); }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll(this.filter).subscribe({
      next: (items) => { this.products = items; this.loading = false; },
      error: () => { this.error = 'Unable to load products'; this.loading = false; }
    });
  }

  edit(p: Product): void { this.selected = p; }
  clear(): void { this.selected = null; }

  onSave(payload: ProductPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.reload(); },
      error: () => { this.saving = false; this.error = 'Save failed'; }
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => (this.error = 'Delete failed')
    });
  }
}
