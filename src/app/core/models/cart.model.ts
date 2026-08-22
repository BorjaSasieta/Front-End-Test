export interface AddToCartRequest {
  id: string;
  colorCode: string;
  storageCode: string;
}

export interface CartResponse {
  count: number;
}
