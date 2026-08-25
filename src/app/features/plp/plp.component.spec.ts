import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PlpComponent } from './plp.component';
import { ProductService } from '../../core/services/product.service';
import { ProductState } from '../../core/state/product.state';
import { Product } from '../../core/models/product.model';
import { of } from 'rxjs';

describe('PlpComponent', () => {
  let component: PlpComponent;
  let fixture: ComponentFixture<PlpComponent>;
  let productServiceSpy: { getProducts: ReturnType<typeof vi.fn> };
  let productState: ProductState;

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
    };

    await TestBed.configureTestingModule({
      imports: [PlpComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        ProductState,
        { provide: ProductService, useValue: productServiceSpy }
      ]
    }).compileComponents();

    productState = TestBed.inject(ProductState);
    fixture = TestBed.createComponent(PlpComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should call loadProducts on init', () => {
    fixture.detectChanges();
    expect(productServiceSpy.getProducts).toHaveBeenCalled();
  });

  it('should display all products initially', () => {
    productState.setProducts(mockProducts);
    fixture.detectChanges();
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should filter products by brand', () => {
    productState.setProducts(mockProducts);
    fixture.detectChanges();
    component.onSearch('Acer');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].brand).toBe('Acer');
  });

  it('should filter products by model', () => {
    productState.setProducts(mockProducts);
    fixture.detectChanges();
    component.onSearch('iPhone');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].model).toBe('iPhone 13');
  });

  it('should show all products when search is empty', () => {
    productState.setProducts(mockProducts);
    fixture.detectChanges();
    component.onSearch('Acer');
    expect(component.filteredProducts().length).toBe(1);

    component.onSearch('');
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should show empty results when no match found', () => {
    productState.setProducts(mockProducts);
    fixture.detectChanges();
    component.onSearch('NonExistent');
    expect(component.filteredProducts().length).toBe(0);
  });
});