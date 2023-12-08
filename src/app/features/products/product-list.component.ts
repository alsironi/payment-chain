import { Component, OnInit } from '@angular/core';
import { Product, ProductPayload } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  displayedColumns = ['code', 'name', 'price', 'active', 'actions'];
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
