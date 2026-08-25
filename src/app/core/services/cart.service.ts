import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { AddToCartRequest, CartResponse } from '../models/cart.model';
import { environment } from '../../../environments/environment';
import { CartState } from '../state/cart.state';
import { handleError } from '../errors/app-error';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly cartState = inject(CartState);
  private readonly apiUrl = `${environment.apiUrl}/api/cart`;

  readonly cartCount = this.cartState.itemCount;
  readonly cartItems = this.cartState.items;
  readonly loading = this.cartState.loading;

  addToCart(request: AddToCartRequest): Observable<CartResponse> {
    this.cartState.setLoading(true);

    return this.http.post<CartResponse>(this.apiUrl, request).pipe(
      tap(() => {
        this.cartState.addItem({
          id: request.id,
          colorCode: request.colorCode,
          storageCode: request.storageCode
        });
        this.cartState.setLoading(false);
      }),
      catchError((error: unknown) => {
        const appError = handleError(error);
        this.cartState.setError(appError.message);
        return throwError(() => appError);
      })
    );
  }

  removeFromCart(id: string, colorCode: string, storageCode: string): void {
    this.cartState.removeItem(id, colorCode, storageCode);
  }

  updateQuantity(id: string, colorCode: string, storageCode: string, quantity: number): void {
    this.cartState.updateQuantity(id, colorCode, storageCode, quantity);
  }

  clearCart(): void {
    this.cartState.clearCart();
  }
}