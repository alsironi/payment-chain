import { CommonModule } from '@angular/common';
import { Component, OnInit, computed } from '@angular/core';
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
import { Customer, CustomerPayload } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';
import { NotificationService } from '../../core/services/notification.service';
import { filterByEmailDomain } from '../../shared/utils/email-domain.filter';
import { toUserMessage } from '../../shared/utils/error-message';
import { confirmAction } from '../../shared/utils/confirm';
import { CustomerFormComponent } from './customer-form.component';
import { removeLocal } from './customer-optimistic';
import { CustomerStore } from './customer.store';
import { registerCustomerTelemetry } from './customer.effects';
import {
  activeCustomerCount,
  customerCount,
  customersSignal,
  errorSignal,
  loadingSignal,
  querySignal
} from './customer.state';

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
  readonly customers = customersSignal;
  readonly loading = loadingSignal;
  readonly error = errorSignal;
  readonly count = customerCount;
  readonly active = activeCustomerCount;
  readonly searchTerm = computed(() => querySignal());
  displayedColumns = ['id', 'name', 'email', 'active', 'actions'];
  filter = '';
  domainFilter = '';
  selected: Customer | null = null;
  saving = false;

  constructor(
    private readonly api: CustomerService,
    private readonly notify: NotificationService,
    private readonly store: CustomerStore
  ) {
    registerCustomerTelemetry((line) => console.debug('[customers]', line));
  }

  ngOnInit(): void { this.reload(); }

  reload(): void {
    loadingSignal.set(true);
    errorSignal.set('');
    querySignal.set(this.filter);
    this.api.getAll(this.filter).subscribe({
      next: (items) => {
        const mapped = filterByEmailDomain(items, this.domainFilter);
        this.store.setAll(mapped);
        loadingSignal.set(false);
      },
      error: (err) => { errorSignal.set(toUserMessage(err, 'Unable to load customers')); loadingSignal.set(false); }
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
      error: () => { this.saving = false; errorSignal.set('Save failed'); this.notify.error('Save failed'); }
    });
  }

  remove(id: number): void {
    if (!confirmAction('Delete this customer?')) return;
    const previous = customersSignal();
    customersSignal.set(removeLocal(previous, id));
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => {
        customersSignal.set(previous);
        errorSignal.set('Delete failed');
        this.notify.error('Delete failed');
      }
    });
  }
}
