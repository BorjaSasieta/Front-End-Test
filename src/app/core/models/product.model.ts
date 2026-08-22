export interface Product {
  id: number;
  brand: string;
  model: string;
  price: number;
  cpu: string;
  ram: string;
  os: string;
  displayResolution: string;
  battery: string;
  camera: string;
  dimensions: string;
  imageUrl: string;
  storageOptions: StorageOption[];
  colorOptions: ColorOption[];
}

export interface StorageOption {
  code: string;
  label: string;
}

export interface ColorOption {
  code: string;
  label: string;
  hex: string;
}

export interface ProductResponse {
  products: Product[];
  total: number;
}
