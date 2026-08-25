import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface ProductStateData {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductStateData = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null
};

@Injectable({
  providedIn: 'root'
})
export class ProductState {
  private readonly _state = signal<ProductStateData>(initialState);

  readonly products = computed(() => this._state().products);
  readonly selectedProduct = computed(() => this._state().selectedProduct);
  readonly loading = computed(() => this._state().loading);
  readonly error = computed(() => this._state().error);

  readonly filteredProducts = signal<Product[]>([]);
  readonly searchQuery = signal<string>('');

  setProducts(products: Product[]): void {
    this._state.update(state => ({
      ...state,
      products,
      loading: false,
      error: null
    }));
    this.filteredProducts.set(products);
  }

  setSelectedProduct(product: Product | null): void {
    this._state.update(state => ({
      ...state,
      selectedProduct: product,
      loading: false,
      error: null
    }));
  }

  setLoading(loading: boolean): void {
    this._state.update(state => ({
      ...state,
      loading
    }));
  }

  setError(error: string | null): void {
    this._state.update(state => ({
      ...state,
      error,
      loading: false
    }));
  }

  filterProducts(query: string): void {
    this.searchQuery.set(query);
    const lowerQuery = query.toLowerCase().trim();

    if (!lowerQuery) {
      this.filteredProducts.set(this._state().products);
      return;
    }

    const filtered = this._state().products.filter(
      p => p.brand.toLowerCase().includes(lowerQuery) ||
           p.model.toLowerCase().includes(lowerQuery)
    );
    this.filteredProducts.set(filtered);
  }

  clearSelectedProduct(): void {
    this._state.update(state => ({
      ...state,
      selectedProduct: null
    }));
  }
}