export type Category = 'all' | 'audio' | 'wearables' | 'home';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: Exclude<Category, 'all'>;
  image: string;
  badge?: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
}
