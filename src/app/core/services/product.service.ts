import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap, catchError, throwError } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../../environments/environment';
import { CacheService } from './cache.service';
import { ProductState } from '../state/product.state';
import { handleError } from '../errors/app-error';

const CACHE_KEY_PRODUCTS = 'products';
const CACHE_KEY_PRODUCT_PREFIX = 'product_';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly cache = inject(CacheService);
  private readonly productState = inject(ProductState);
  private readonly apiUrl = `${environment.apiUrl}/api/product`;

  getProducts(): Observable<Product[]> {
    const cached = this.cache.get<Product[]>(CACHE_KEY_PRODUCTS);
    if (cached) {
      this.productState.setProducts(cached);
      return of(cached);
    }

    this.productState.setLoading(true);

    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap(products => {
        this.cache.set(CACHE_KEY_PRODUCTS, products);
        this.productState.setProducts(products);
      }),
      catchError((error: unknown) => {
        const appError = handleError(error);
        this.productState.setError(appError.message);
        return throwError(() => appError);
      })
    );
  }

  getProductById(id: string): Observable<Product> {
    const cacheKey = `${CACHE_KEY_PRODUCT_PREFIX}${id}`;
    const cached = this.cache.get<Product>(cacheKey);
    if (cached) {
      this.productState.setSelectedProduct(cached);
      return of(cached);
    }

    this.productState.setLoading(true);

    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      tap(product => {
        this.cache.set(cacheKey, product);
        this.productState.setSelectedProduct(product);
      }),
      catchError((error: unknown) => {
        const appError = handleError(error);
        this.productState.setError(appError.message);
        return throwError(() => appError);
      })
    );
  }
}