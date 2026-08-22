import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { SearchComponent } from './components/search/search.component';
import { ItemComponent } from './components/item/item.component';

@Component({
  selector: 'app-plp',
  standalone: true,
  imports: [SearchComponent, ItemComponent],
  templateUrl: './plp.component.html',
  styleUrls: ['./plp.component.scss']
})
export class PlpComponent implements OnInit {
  private readonly productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly filteredProducts = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.filteredProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar los productos. Por favor, inténtalo de nuevo.');
        this.loading.set(false);
      }
    });
  }

  onSearch(term: string): void {
    const lowerTerm = term.toLowerCase().trim();
    if (!lowerTerm) {
      this.filteredProducts.set(this.products());
      return;
    }

    const filtered = this.products().filter(
      p => p.brand.toLowerCase().includes(lowerTerm) ||
           p.model.toLowerCase().includes(lowerTerm)
    );
    this.filteredProducts.set(filtered);
  }
}
