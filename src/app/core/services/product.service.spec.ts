import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProductService } from './product.service';
import { Product } from '../models/product.model';
import { CacheService } from './cache.service';
import { ProductState } from '../state/product.state';
import { environment } from '../../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  let cacheService: CacheService;
  let productState: ProductState;

  const mockProducts: Product[] = [
    {
      id: 'ZmGrkLRPXOTpxsU4jjAcv',
      brand: 'Acer',
      model: 'Iconia Talk S',
      price: '170',
      imgUrl: 'https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg',
      cpu: 'Quad-core 1.3 GHz',
      ram: '2 GB RAM',
      os: 'Android 6.0',
      displayResolution: '720 x 1280 pixels',
      battery: '3400 mAh',
      primaryCamera: ['13 MP'],
      dimensions: '191.7 x 101 x 9.4 mm',
      options: {
        colors: [{ code: 1000, name: 'Black' }],
        storages: [{ code: 2000, name: '16 GB' }, { code: 2001, name: '32 GB' }]
      }
    },
    {
      id: 'cGjFJlmqNPIwU59AOcY8H',
      brand: 'Acer',
      model: 'Liquid Z6 Plus',
      price: '250',
      imgUrl: 'https://itx-frontend-test.onrender.com/images/cGjFJlmqNPIwU59AOcY8H.jpg'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        ProductState
      ]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
    cacheService = TestBed.inject(CacheService);
    productState = TestBed.inject(ProductState);
    cacheService.clear();
  });

  afterEach(() => {
    httpMock.verify();
    cacheService.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getProducts', () => {
    it('should return a list of products', () => {
      service.getProducts().subscribe(products => {
        expect(products.length).toBe(2);
        expect(products).toEqual(mockProducts);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product`);
      expect(req.request.method).toBe('GET');
      req.flush(mockProducts);
    });

    it('should update state with products', () => {
      service.getProducts().subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product`);
      req.flush(mockProducts);

      expect(productState.products().length).toBe(2);
      expect(productState.loading()).toBe(false);
    });

    it('should return cached products on second call', () => {
      service.getProducts().subscribe();
      const req = httpMock.expectOne(`${environment.apiUrl}/api/product`);
      req.flush(mockProducts);

      service.getProducts().subscribe(products => {
        expect(products.length).toBe(2);
      });

      httpMock.expectNone(`${environment.apiUrl}/api/product`);
    });

    it('should handle empty product list', () => {
      service.getProducts().subscribe(products => {
        expect(products.length).toBe(0);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product`);
      req.flush([]);
    });
  });

  describe('getProductById', () => {
    it('should return a single product', () => {
      service.getProductById('ZmGrkLRPXOTpxsU4jjAcv').subscribe(product => {
        expect(product).toEqual(mockProducts[0]);
        expect(product.brand).toBe('Acer');
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product/ZmGrkLRPXOTpxsU4jjAcv`);
      expect(req.request.method).toBe('GET');
      req.flush(mockProducts[0]);
    });

    it('should update state with selected product', () => {
      service.getProductById('ZmGrkLRPXOTpxsU4jjAcv').subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product/ZmGrkLRPXOTpxsU4jjAcv`);
      req.flush(mockProducts[0]);

      expect(productState.selectedProduct()).toEqual(mockProducts[0]);
      expect(productState.loading()).toBe(false);
    });

    it('should return cached product on second call', () => {
      service.getProductById('ZmGrkLRPXOTpxsU4jjAcv').subscribe();
      const req = httpMock.expectOne(`${environment.apiUrl}/api/product/ZmGrkLRPXOTpxsU4jjAcv`);
      req.flush(mockProducts[0]);

      service.getProductById('ZmGrkLRPXOTpxsU4jjAcv').subscribe(product => {
        expect(product.id).toBe('ZmGrkLRPXOTpxsU4jjAcv');
      });

      httpMock.expectNone(`${environment.apiUrl}/api/product/ZmGrkLRPXOTpxsU4jjAcv`);
    });
  });
});