import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { Transaction, TransactionPayload, TransactionStatus } from '../../core/models/transaction.model';
import { TransactionService } from '../../core/services/transaction.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { TransactionFormComponent } from './transaction-form.component';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink, MoneyPipe,
    MatButtonModule, MatCardModule, MatFormFieldModule, MatSelectModule,
    MatProgressSpinnerModule, MatTableModule, MatSortModule, MatPaginatorModule, MatChipsModule, TransactionFormComponent
  ],
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent implements OnInit {
  transactions: Transaction[] = [];
  displayedColumns = ['reference', 'customerId', 'amount', 'status'];
  loading = false;
  error = '';
  statusFilter: TransactionStatus | '' = '';
  selected: Transaction | null = null;
  saving = false;

  constructor(private readonly api: TransactionService, private readonly notify: NotificationService) {}

  ngOnInit(): void { this.reload(); }

  edit(t: Transaction): void { this.selected = t; }
  clear(): void { this.selected = null; }

  onSave(payload: TransactionPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.notify.success('Transaction saved'); this.reload(); },
      error: () => { this.saving = false; this.error = 'Save failed'; this.notify.error('Save failed'); }
    });
  }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll(this.statusFilter || null).subscribe({
      next: (items) => { this.transactions = items; this.loading = false; },
      error: () => { this.error = 'Unable to load transactions'; this.loading = false; }
    });
  }
}
