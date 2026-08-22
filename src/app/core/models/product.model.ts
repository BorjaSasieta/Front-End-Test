export interface Product {
  id: string;
  brand: string;
  model: string;
  price: string;
  imgUrl: string;
  cpu?: string;
  ram?: string;
  os?: string;
  displayResolution?: string;
  battery?: string;
  primaryCamera?: string | string[];
  secondaryCmera?: string[];
  dimentions?: string;
  internalMemory?: string[];
  options?: ProductOptions;
}

export interface ProductOptions {
  colors: ProductOption[];
  storages: ProductOption[];
}

export interface ProductOption {
  code: number;
  name: string;
}
