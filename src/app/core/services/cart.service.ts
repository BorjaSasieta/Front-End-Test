import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AddToCartRequest, CartResponse } from '../models/cart.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api/cart`;

  private readonly _cartCount = signal(0);

  readonly cartCount = this._cartCount.asReadonly();

  addToCart(request: AddToCartRequest): Observable<CartResponse> {
    return this.http.post<CartResponse>(this.apiUrl, request).pipe(
      tap(() => {
        this._cartCount.update(c => c + 1);
      })
    );
  }
}
