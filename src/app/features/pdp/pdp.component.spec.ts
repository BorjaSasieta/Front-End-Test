import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PdpComponent } from './pdp.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';

describe('PdpComponent', () => {
  let component: PdpComponent;
  let fixture: ComponentFixture<PdpComponent>;
  let productServiceSpy: Mocked<ProductService>;

  const mockProduct: Product = {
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
  };

  beforeEach(async () => {
    productServiceSpy = {
      getProductById: vi.fn().mockReturnValue(of(mockProduct))
    } as unknown as Mocked<ProductService>;

    await TestBed.configureTestingModule({
      imports: [PdpComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ProductService, useValue: productServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PdpComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', 1);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load product on init', () => {
    expect(productServiceSpy.getProductById).toHaveBeenCalledWith(1);
    expect(component.product()).toEqual(mockProduct);
  });

  it('should display product brand', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__brand')?.textContent).toContain('Samsung');
  });

  it('should display product model', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__model')?.textContent).toContain('Galaxy S21');
  });

  it('should display product price', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__price')?.textContent).toContain('899');
  });

  it('should have back link to product list', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const backLink = compiled.querySelector('.pdp__back-link');
    expect(backLink?.getAttribute('href')).toBe('/phones');
  });

  it('should display product image', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    expect(img?.getAttribute('src')).toBe('https://example.com/s21.jpg');
  });
});
