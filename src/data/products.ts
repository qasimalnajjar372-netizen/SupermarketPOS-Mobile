import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  'Produce',
  'Bakery',
  'Dairy',
  'Meat',
  'Beverages',
  'Pantry',
  'Frozen',
  'Household',
];

export const PRODUCTS: Product[] = [
  { id: 'p01', name: 'Bananas (per lb)', price: 0.59, category: 'Produce', emoji: '🍌', sku: '400001' },
  { id: 'p02', name: 'Red Apples (per lb)', price: 1.29, category: 'Produce', emoji: '🍎', sku: '400002' },
  { id: 'p03', name: 'Avocado', price: 1.49, category: 'Produce', emoji: '🥑', sku: '400003' },
  { id: 'p04', name: 'Roma Tomatoes (per lb)', price: 0.99, category: 'Produce', emoji: '🍅', sku: '400004' },
  { id: 'p05', name: 'Carrots (2 lb bag)', price: 1.99, category: 'Produce', emoji: '🥕', sku: '400005' },

  { id: 'p06', name: 'Sourdough Loaf', price: 3.49, category: 'Bakery', emoji: '🍞', sku: '410001' },
  { id: 'p07', name: 'Croissant', price: 1.25, category: 'Bakery', emoji: '🥐', sku: '410002' },
  { id: 'p08', name: 'Bagel (6 pack)', price: 3.99, category: 'Bakery', emoji: '🥯', sku: '410003' },

  { id: 'p09', name: 'Whole Milk (1 gal)', price: 3.79, category: 'Dairy', emoji: '🥛', sku: '420001' },
  { id: 'p10', name: 'Large Eggs (dozen)', price: 2.89, category: 'Dairy', emoji: '🥚', sku: '420002' },
  { id: 'p11', name: 'Cheddar Cheese', price: 4.49, category: 'Dairy', emoji: '🧀', sku: '420003' },
  { id: 'p12', name: 'Greek Yogurt', price: 1.19, category: 'Dairy', emoji: '🍶', sku: '420004' },

  { id: 'p13', name: 'Chicken Breast (per lb)', price: 4.99, category: 'Meat', emoji: '🍗', sku: '430001' },
  { id: 'p14', name: 'Ground Beef (per lb)', price: 5.49, category: 'Meat', emoji: '🥩', sku: '430002' },
  { id: 'p15', name: 'Bacon (12 oz)', price: 6.29, category: 'Meat', emoji: '🥓', sku: '430003' },

  { id: 'p16', name: 'Bottled Water (24 pk)', price: 4.99, category: 'Beverages', emoji: '💧', sku: '440001' },
  { id: 'p17', name: 'Orange Juice (64 oz)', price: 3.99, category: 'Beverages', emoji: '🧃', sku: '440002' },
  { id: 'p18', name: 'Cola (12 pk)', price: 6.49, category: 'Beverages', emoji: '🥤', sku: '440003' },
  { id: 'p19', name: 'Ground Coffee', price: 7.99, category: 'Beverages', emoji: '☕', sku: '440004' },

  { id: 'p20', name: 'Spaghetti (1 lb)', price: 1.49, category: 'Pantry', emoji: '🍝', sku: '450001' },
  { id: 'p21', name: 'Marinara Sauce', price: 2.29, category: 'Pantry', emoji: '🥫', sku: '450002' },
  { id: 'p22', name: 'White Rice (5 lb)', price: 5.99, category: 'Pantry', emoji: '🍚', sku: '450003' },
  { id: 'p23', name: 'Peanut Butter', price: 3.49, category: 'Pantry', emoji: '🥜', sku: '450004' },

  { id: 'p24', name: 'Frozen Pizza', price: 5.49, category: 'Frozen', emoji: '🍕', sku: '460001' },
  { id: 'p25', name: 'Ice Cream (1 qt)', price: 4.29, category: 'Frozen', emoji: '🍨', sku: '460002' },
  { id: 'p26', name: 'Frozen Berries', price: 3.79, category: 'Frozen', emoji: '🫐', sku: '460003' },

  { id: 'p27', name: 'Paper Towels (6 rolls)', price: 7.49, category: 'Household', emoji: '🧻', sku: '470001' },
  { id: 'p28', name: 'Dish Soap', price: 2.99, category: 'Household', emoji: '🧴', sku: '470002' },
  { id: 'p29', name: 'Laundry Detergent', price: 9.99, category: 'Household', emoji: '🧺', sku: '470003' },
  { id: 'p30', name: 'Trash Bags (40 ct)', price: 6.99, category: 'Household', emoji: '🗑️', sku: '470004' },
];
