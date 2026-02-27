import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Transaction, TransactionPayload, TransactionStatus } from '../models/transaction.model';
import { retryWithJitter } from '../../shared/utils/retry-jitter';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/transactions`;

  getAll(status?: TransactionStatus | null, customerId?: number): Observable<Transaction[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    if (customerId != null) params = params.set('customerId', String(customerId));
    return this.http.get<Transaction[]>(this.url, { params }).pipe(retryWithJitter());
  }

  getById(id: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.url}/${id}`);
  }

  create(payload: TransactionPayload): Observable<Transaction> {
    return this.http.post<Transaction>(this.url, payload);
  }

  update(id: number, payload: TransactionPayload): Observable<Transaction> {
    return this.http.put<Transaction>(`${this.url}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
