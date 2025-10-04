
export interface Product {
  id: number;
  name: string;
  description: string;
  pricePerGram: number;
  imageUrl: string;
  botanicalName: string;
}

export interface CartItem extends Product {
  quantity: number;
}
