export type Category =
  | 'Produce'
  | 'Bakery'
  | 'Dairy'
  | 'Meat'
  | 'Beverages'
  | 'Pantry'
  | 'Frozen'
  | 'Household';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  emoji: string;
  /** Stock keeping unit / barcode shown on the product and receipt. */
  sku: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface Sale {
  id: string;
  lines: CartLine[];
  subtotal: number;
  tax: number;
  total: number;
  tendered: number;
  change: number;
  createdAt: Date;
}
