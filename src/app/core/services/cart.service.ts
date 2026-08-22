import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AddToCartRequest, CartResponse } from '../models/cart.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api/cart`;
  private readonly cartCountSubject = new BehaviorSubject<number>(0);

  readonly cartCount$ = this.cartCountSubject.asObservable();

  get cartCount(): number {
    return this.cartCountSubject.value;
  }

  addToCart(request: AddToCartRequest): Observable<CartResponse> {
    return this.http.post<CartResponse>(this.apiUrl, request).pipe(
      tap(response => this.cartCountSubject.next(response.cartCount))
    );
  }
}
