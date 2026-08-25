import { computed, Injectable, signal } from '@angular/core';

export interface CartItem {
  id: string;
  colorCode: string;
  storageCode: string;
  quantity: number;
}

export interface CartStateData {
  items: CartItem[];
  loading: boolean;
  error: string | null;
}

const initialState: CartStateData = {
  items: [],
  loading: false,
  error: null
};

@Injectable({
  providedIn: 'root'
})
export class CartState {
  private readonly _state = signal<CartStateData>(initialState);

  readonly items = computed(() => this._state().items);
  readonly loading = computed(() => this._state().loading);
  readonly error = computed(() => this._state().error);
  readonly itemCount = computed(() =>
    this._state().items.reduce((total, item) => total + item.quantity, 0)
  );

  addItem(item: Omit<CartItem, 'quantity'>): void {
    this._state.update(state => {
      const existingIndex = state.items.findIndex(
        i => i.id === item.id && i.colorCode === item.colorCode && i.storageCode === item.storageCode
      );

      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1
        };
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [...state.items, { ...item, quantity: 1 }]
      };
    });
  }

  removeItem(id: string, colorCode: string, storageCode: string): void {
    this._state.update(state => ({
      ...state,
      items: state.items.filter(
        i => !(i.id === id && i.colorCode === colorCode && i.storageCode === storageCode)
      )
    }));
  }

  updateQuantity(id: string, colorCode: string, storageCode: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(id, colorCode, storageCode);
      return;
    }

    this._state.update(state => ({
      ...state,
      items: state.items.map(item =>
        item.id === id && item.colorCode === colorCode && item.storageCode === storageCode
          ? { ...item, quantity }
          : item
      )
    }));
  }

  clearCart(): void {
    this._state.set(initialState);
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
}