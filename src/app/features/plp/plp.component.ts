import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { ProductState } from '../../core/state/product.state';
import { SearchComponent } from './components/search/search.component';
import { ItemComponent } from './components/item/item.component';

@Component({
  selector: 'app-plp',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SearchComponent, ItemComponent],
  templateUrl: './plp.component.html',
  styleUrls: ['./plp.component.scss']
})
export class PlpComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly productState = inject(ProductState);

  readonly filteredProducts = this.productState.filteredProducts;
  readonly loading = this.productState.loading;
  readonly error = this.productState.error;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe();
  }

  onSearch(term: string): void {
    this.productState.filterProducts(term);
  }
}