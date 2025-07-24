import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Transaction, TransactionPayload, TransactionStatus } from '../../core/models/transaction.model';
import { NotificationService } from '../../core/services/notification.service';
import { TransactionService } from '../../core/services/transaction.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { TransactionFormComponent } from './transaction-form.component';
import { patchStatusLocal } from './transaction-optimistic';
import {
  settledCount,
  statusFilterSignal,
  transactionCount,
  transactionsByStatus,
  transactionsSignal,
  txErrorSignal,
  txLoadingSignal
} from './transaction.state';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink, MoneyPipe, TransactionFormComponent,
    MatButtonModule, MatCardModule, MatFormFieldModule, MatSelectModule,
    MatProgressSpinnerModule, MatTableModule, MatSortModule, MatPaginatorModule, MatChipsModule
  ],
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent implements OnInit {
  readonly transactions = transactionsByStatus;
  readonly loading = txLoadingSignal;
  readonly error = txErrorSignal;
  readonly count = transactionCount;
  readonly settled = settledCount;
  displayedColumns = ['reference', 'customerId', 'amount', 'status'];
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
      error: () => { this.saving = false; txErrorSignal.set('Save failed'); this.notify.error('Save failed'); }
    });
  }

  markSettled(id: number): void {
    const previous = transactionsSignal();
    transactionsSignal.set(patchStatusLocal(previous, id, 'settled'));
    const row = previous.find((t) => t.id === id);
    if (!row) return;
    this.api.update(id, { ...row, status: 'settled' }).subscribe({
      error: () => { transactionsSignal.set(previous); this.notify.error('Status update failed'); }
    });
  }

  reload(): void {
    txLoadingSignal.set(true);
    txErrorSignal.set('');
    statusFilterSignal.set(this.statusFilter);
    this.api.getAll(this.statusFilter || null).subscribe({
      next: (items) => { transactionsSignal.set(items); txLoadingSignal.set(false); },
      error: () => { txErrorSignal.set('Unable to load transactions'); txLoadingSignal.set(false); }
    });
  }
}
