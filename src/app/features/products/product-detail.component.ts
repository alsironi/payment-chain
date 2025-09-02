import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { CustomerProductPipe } from '../../shared/pipes/customer-product.pipe';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule, MoneyPipe, CustomerProductPipe],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  error = '';

  constructor(private readonly route: ActivatedRoute, private readonly api: ProductService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getById(id).subscribe({
      next: (p) => (this.product = p),
      error: () => (this.error = 'Product not found')
    });
  }
}
