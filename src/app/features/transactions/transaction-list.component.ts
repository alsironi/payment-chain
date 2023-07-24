import { Component, OnInit } from '@angular/core';
import { Transaction, TransactionStatus } from '../../core/models/transaction.model';
import { TransactionService } from '../../core/services/transaction.service';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent implements OnInit {
  transactions: Transaction[] = [];
  loading = false;
  error = '';
  statusFilter: TransactionStatus | '' = '';

  constructor(private readonly api: TransactionService) {}

  ngOnInit(): void { this.reload(); }

  reload(): void {
    this.loading = true;
    this.error = '';
    const status = this.statusFilter || null;
    this.api.getAll(status).subscribe({
      next: (items) => { this.transactions = items; this.loading = false; },
      error: () => { this.error = 'Unable to load transactions'; this.loading = false; }
    });
  }
}
