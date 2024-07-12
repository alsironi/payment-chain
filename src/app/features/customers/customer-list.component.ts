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
import { Customer, CustomerPayload } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';
import { NotificationService } from '../../core/services/notification.service';
import { filterByEmailDomain } from '../../shared/utils/email-domain.filter';
import { CustomerFormComponent } from './customer-form.component';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink, CustomerFormComponent,
    MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatTableModule, MatSortModule, MatPaginatorModule
  ],
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  displayedColumns = ['id', 'name', 'email', 'active', 'actions'];
  loading = false;
  error = '';
  filter = '';
  domainFilter = '';
  selected: Customer | null = null;
  saving = false;

  constructor(private readonly api: CustomerService, private readonly notify: NotificationService) {}

  ngOnInit(): void { this.reload(); }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll(this.filter).subscribe({
      next: (items) => {
        this.customers = filterByEmailDomain(items, this.domainFilter);
        this.loading = false;
      },
      error: () => { this.error = 'Unable to load customers'; this.loading = false; }
    });
  }

  edit(c: Customer): void { this.selected = c; }
  clear(): void { this.selected = null; }

  onSave(payload: CustomerPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.reload(); },
      error: () => { this.saving = false; this.error = 'Save failed'; this.notify.error('Save failed'); }
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => { this.error = 'Delete failed'; this.notify.error('Delete failed'); }
    });
  }
}
