import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItemComponent } from './item.component';
import { Product } from '../../../../core/models/product.model';

describe('ItemComponent', () => {
  let component: ItemComponent;
  let fixture: ComponentFixture<ItemComponent>;

  const mockProduct: Product = {
    id: 'ZmGrkLRPXOTpxsU4jjAcv',
    brand: 'Acer',
    model: 'Iconia Talk S',
    price: '170',
    imgUrl: 'https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg'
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
    expect(compiled.querySelector('.item__brand')?.textContent).toContain('Acer');
  });

  it('should display product model', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.item__model')?.textContent).toContain('Iconia Talk S');
  });

  it('should display formatted product price', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.item__price')?.textContent).toContain('170');
  });

  it('should have link to product detail', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/phones/ZmGrkLRPXOTpxsU4jjAcv');
  });

  it('should display product image', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    expect(img?.getAttribute('src')).toBe('https://itx-frontend-test.onrender.com/images/ZmGrkLRPXOTpxsU4jjAcv.jpg');
    expect(img?.getAttribute('alt')).toBe('Acer Iconia Talk S');
  });
});
