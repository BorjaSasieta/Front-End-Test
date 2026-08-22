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
    id: 'ZmGrkLRPXOTpxsU4jjAcv',
    brand: 'Acer',
    model: 'Iconia Talk S',
    price: '170',
    imgUrl: 'https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg',
    cpu: 'Quad-core 1.3 GHz Cortex-A53',
    ram: '2 GB RAM',
    os: 'Android 6.0 (Marshmallow)',
    displayResolution: '720 x 1280 pixels',
    battery: '3400 mAh',
    primaryCamera: ['13 MP', 'autofocus'],
    dimentions: '191.7 x 101 x 9.4 mm',
    options: {
      colors: [{ code: 1000, name: 'Black' }],
      storages: [{ code: 2000, name: '16 GB' }, { code: 2001, name: '32 GB' }]
    }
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
    fixture.componentRef.setInput('id', 'ZmGrkLRPXOTpxsU4jjAcv');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load product on init', () => {
    expect(productServiceSpy.getProductById).toHaveBeenCalledWith('ZmGrkLRPXOTpxsU4jjAcv');
    expect(component.product()).toEqual(mockProduct);
  });

  it('should display product brand', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__brand')?.textContent).toContain('Acer');
  });

  it('should display product model', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__model')?.textContent).toContain('Iconia Talk S');
  });

  it('should display product price', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.description__price')?.textContent).toContain('170');
  });

  it('should have back link to product list', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const backLink = compiled.querySelector('.pdp__back-link');
    expect(backLink?.getAttribute('href')).toBe('/phones');
  });

  it('should display product image', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    expect(img?.getAttribute('src')).toBe('https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg');
  });
});
