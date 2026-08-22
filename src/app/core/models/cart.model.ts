export interface CartItem {
  productId: number;
  colorCode: string;
  storageCode: string;
  quantity: number;
}

export interface AddToCartRequest {
  productId: number;
  colorCode: string;
  storageCode: string;
}

export interface CartResponse {
  cartCount: number;
}
