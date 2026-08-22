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
      id: 'ZmGrkLRPXOTpxsU4jjAcv',
      brand: 'Acer',
      model: 'Iconia Talk S',
      price: '170',
      imgUrl: 'https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg'
    },
    {
      id: 'cGjFJlmqNPIwU59AOcY8H',
      brand: 'Apple',
      model: 'iPhone 13',
      price: '999',
      imgUrl: 'https://itx-frontend-test.onrender.com/images/cGjFJlmqNPIwU59AOcY8H.jpg'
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
    component.onSearch('Acer');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].brand).toBe('Acer');
  });

  it('should filter products by model', () => {
    component.onSearch('iPhone');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].model).toBe('iPhone 13');
  });

  it('should show all products when search is empty', () => {
    component.onSearch('Acer');
    expect(component.filteredProducts().length).toBe(1);

    component.onSearch('');
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should show empty results when no match found', () => {
    component.onSearch('NonExistent');
    expect(component.filteredProducts().length).toBe(0);
  });
});
