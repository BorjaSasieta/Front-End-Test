import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProductService } from './product.service';
import { Product } from '../models/product.model';
import { CacheService } from './cache.service';
import { environment } from '../../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  let cacheService: CacheService;

  const mockProducts: Product[] = [
    {
      id: 1,
      brand: 'Samsung',
      model: 'Galaxy S21',
      price: 899,
      cpu: 'Exynos 2100',
      ram: '8GB',
      os: 'Android 11',
      displayResolution: '2400x1080',
      battery: '4000mAh',
      camera: '12MP + 64MP + 12MP',
      dimensions: '151.7 x 71.2 x 7.9 mm',
      imageUrl: 'https://example.com/s21.jpg',
      storageOptions: [{ code: '128gb', label: '128GB' }],
      colorOptions: [{ code: 'black', label: 'Negro', hex: '#000' }]
    },
    {
      id: 2,
      brand: 'Apple',
      model: 'iPhone 13',
      price: 999,
      cpu: 'A15 Bionic',
      ram: '4GB',
      os: 'iOS 15',
      displayResolution: '2532x1170',
      battery: '3240mAh',
      camera: '12MP + 12MP',
      dimensions: '146.7 x 71.5 x 7.65 mm',
      imageUrl: 'https://example.com/iphone13.jpg',
      storageOptions: [{ code: '256gb', label: '256GB' }],
      colorOptions: [{ code: 'blue', label: 'Azul', hex: '#0000FF' }]
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
    cacheService = TestBed.inject(CacheService);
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
      service.getProductById(1).subscribe(product => {
        expect(product).toEqual(mockProducts[0]);
        expect(product.brand).toBe('Samsung');
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/product/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockProducts[0]);
    });

    it('should return cached product on second call', () => {
      service.getProductById(1).subscribe();
      const req = httpMock.expectOne(`${environment.apiUrl}/api/product/1`);
      req.flush(mockProducts[0]);

      service.getProductById(1).subscribe(product => {
        expect(product.id).toBe(1);
      });

      httpMock.expectNone(`${environment.apiUrl}/api/product/1`);
    });
  });
});
