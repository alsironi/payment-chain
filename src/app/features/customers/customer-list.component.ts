import { Component, OnInit } from '@angular/core';
import { Customer } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  displayedColumns = ['id', 'name', 'email', 'active', 'actions'];
  loading = false;
  error = '';
  filter = '';

  constructor(private readonly api: CustomerService) {}

  ngOnInit(): void { this.reload(); }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll(this.filter).subscribe({
      next: (items) => { this.customers = items; this.loading = false; },
      error: () => { this.error = 'Unable to load customers'; this.loading = false; }
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => (this.error = 'Delete failed')
    });
  }
}
