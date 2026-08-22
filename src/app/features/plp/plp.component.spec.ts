import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PlpComponent } from './plp.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';

describe('PlpComponent', () => {
  let component: PlpComponent;
  let fixture: ComponentFixture<PlpComponent>;
  let productServiceSpy: Mocked<ProductService>;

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

  beforeEach(async () => {
    productServiceSpy = {
      getProducts: vi.fn().mockReturnValue(of(mockProducts))
    } as unknown as Mocked<ProductService>;

    await TestBed.configureTestingModule({
      imports: [PlpComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ProductService, useValue: productServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PlpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    expect(productServiceSpy.getProducts).toHaveBeenCalled();
    expect(component.products().length).toBe(2);
  });

  it('should display all products initially', () => {
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should filter products by brand', () => {
    component.onSearch('Samsung');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].brand).toBe('Samsung');
  });

  it('should filter products by model', () => {
    component.onSearch('iPhone');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].model).toBe('iPhone 13');
  });

  it('should show all products when search is empty', () => {
    component.onSearch('Samsung');
    expect(component.filteredProducts().length).toBe(1);

    component.onSearch('');
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should show empty results when no match found', () => {
    component.onSearch('NonExistent');
    expect(component.filteredProducts().length).toBe(0);
  });
});
