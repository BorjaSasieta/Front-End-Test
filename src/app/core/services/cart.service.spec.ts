import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { CartService } from './cart.service';
import { CartState } from '../state/cart.state';
import { environment } from '../../../environments/environment';

describe('CartService', () => {
  let service: CartService;
  let httpMock: HttpTestingController;
  let cartState: CartState;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        CartState
      ]
    });
    service = TestBed.inject(CartService);
    httpMock = TestBed.inject(HttpTestingController);
    cartState = TestBed.inject(CartState);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial cart count of 0', () => {
    expect(service.cartCount()).toBe(0);
  });

  describe('addToCart', () => {
    it('should add item to cart and increment count', () => {
      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cart`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      });
      req.flush({ count: 1 });

      expect(service.cartCount()).toBe(1);
      expect(cartState.items().length).toBe(1);
    });

    it('should increment count on multiple additions', () => {
      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      service.addToCart({
        id: 'cGjFJlmqNPIwU59AOcY8H',
        colorCode: '1000',
        storageCode: '2001'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      expect(service.cartCount()).toBe(2);
      expect(cartState.items().length).toBe(2);
    });

    it('should update quantity for duplicate items', () => {
      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      expect(service.cartCount()).toBe(2);
      expect(cartState.items().length).toBe(1);
      expect(cartState.items()[0].quantity).toBe(2);
    });
  });

  describe('removeFromCart', () => {
    it('should remove item from cart', () => {
      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      service.removeFromCart('ZmGrkLRPXOTpxsU4jjAcv', '1000', '2000');

      expect(service.cartCount()).toBe(0);
      expect(cartState.items().length).toBe(0);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      service.addToCart({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: '1000',
        storageCode: '2000'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      service.addToCart({
        id: 'cGjFJlmqNPIwU59AOcY8H',
        colorCode: '1000',
        storageCode: '2001'
      }).subscribe();
      httpMock.expectOne(`${environment.apiUrl}/api/cart`).flush({ count: 1 });

      service.clearCart();

      expect(service.cartCount()).toBe(0);
      expect(cartState.items().length).toBe(0);
    });
  });
});