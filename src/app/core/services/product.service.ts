import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductPayload } from '../models/product.model';
import { CacheService } from './cache.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly cache = inject(CacheService);
  private readonly url = `${environment.apiBaseUrl}/products`;

  getAll(search?: string, customerId?: number): Observable<Product[]> {
    const key = `products:${search?.trim() ?? ''}:${customerId ?? ''}`;
    const hit = this.cache.get<Product[]>(key);
    if (hit) return of(hit);
    let params = new HttpParams();
    if (search?.trim()) params = params.set('q', search.trim());
    if (customerId != null) params = params.set('customerId', String(customerId));
    return this.http.get<Product[]>(this.url, { params }).pipe(tap((items) => this.cache.set(key, items)));
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  create(payload: ProductPayload): Observable<Product> {
    return this.http.post<Product>(this.url, payload).pipe(tap(() => this.cache.invalidatePrefix('products:')));
  }

  update(id: number, payload: ProductPayload): Observable<Product> {
    return this.http.put<Product>(`${this.url}/${id}`, payload).pipe(tap(() => this.cache.invalidatePrefix('products:')));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(tap(() => this.cache.invalidatePrefix('products:')));
  }
}
