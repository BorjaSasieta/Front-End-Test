import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { CartService } from './cart.service';
import { CartResponse } from '../models/cart.model';
import { environment } from '../../../environments/environment';

describe('CartService', () => {
  let service: CartService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(CartService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial cart count of 0', () => {
    expect(service.cartCount).toBe(0);
  });

  describe('addToCart', () => {
    it('should add item to cart and update count', () => {
      const mockResponse: CartResponse = { cartCount: 3 };

      service.addToCart({
        productId: 1,
        colorCode: 'black',
        storageCode: '128gb'
      }).subscribe(response => {
        expect(response.cartCount).toBe(3);
        expect(service.cartCount).toBe(3);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cart`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({
        productId: 1,
        colorCode: 'black',
        storageCode: '128gb'
      });
      req.flush(mockResponse);
    });

    it('should emit cart count through observable', () => {
      const mockResponse: CartResponse = { cartCount: 2 };
      let emittedCount = 0;

      service.cartCount$.subscribe(count => {
        emittedCount = count;
      });

      service.addToCart({
        productId: 1,
        colorCode: 'blue',
        storageCode: '256gb'
      }).subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cart`);
      req.flush(mockResponse);

      expect(emittedCount).toBe(2);
    });

    it('should handle multiple additions', () => {
      service.addToCart({
        productId: 1,
        colorCode: 'black',
        storageCode: '128gb'
      }).subscribe();

      const req1 = httpMock.expectOne(`${environment.apiUrl}/api/cart`);
      req1.flush({ cartCount: 1 });

      service.addToCart({
        productId: 2,
        colorCode: 'blue',
        storageCode: '256gb'
      }).subscribe();

      const req2 = httpMock.expectOne(`${environment.apiUrl}/api/cart`);
      req2.flush({ cartCount: 2 });

      expect(service.cartCount).toBe(2);
    });
  });
});
