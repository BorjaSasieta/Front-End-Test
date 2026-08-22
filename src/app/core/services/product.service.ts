import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../../environments/environment';
import { CacheService } from './cache.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly cache = inject(CacheService);
  private readonly apiUrl = `${environment.apiUrl}/api/product`;

  getProducts(): Observable<Product[]> {
    const cached = this.cache.get<Product[]>('products');
    if (cached) return of(cached);

    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap(products => this.cache.set('products', products))
    );
  }

  getProductById(id: number): Observable<Product> {
    const cacheKey = `product_${id}`;
    const cached = this.cache.get<Product>(cacheKey);
    if (cached) return of(cached);

    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      tap(product => this.cache.set(cacheKey, product))
    );
  }
}
