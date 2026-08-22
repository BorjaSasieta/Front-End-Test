import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItemComponent } from './item.component';
import { Product } from '../../../../core/models/product.model';

describe('ItemComponent', () => {
  let component: ItemComponent;
  let fixture: ComponentFixture<ItemComponent>;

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
    await TestBed.configureTestingModule({
      imports: [ItemComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display product brand', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.item__brand')?.textContent).toContain('Samsung');
  });

  it('should display product model', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.item__model')?.textContent).toContain('Galaxy S21');
  });

  it('should display formatted product price', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.item__price')?.textContent).toContain('899');
  });

  it('should have link to product detail', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/phones/1');
  });

  it('should display product image', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    expect(img?.getAttribute('src')).toBe('https://example.com/s21.jpg');
    expect(img?.getAttribute('alt')).toBe('Galaxy S21');
  });
});
