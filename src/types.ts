export type DietType = 'veg' | 'nonveg';

export type MenuCategory =
  | 'All'
  | 'Bowls'
  | 'Rice Bowls'
  | 'Sandwiches'
  | 'Subs'
  | 'Protein Shakes'
  | 'Beverages'
  | 'Fruit Bowls'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  subtitle?: string;
  price: number | null;
  category: Exclude<MenuCategory, 'All'>;
  diet: DietType;
  bestseller: boolean;
  custom: boolean;
  img: string;
  desc: string;
  sauceOptions?: string[];
  prepOptions?: string[];
}

export interface CartLine {
  key: string;
  itemId: string;
  qty: number;
  sauce?: string;
  prep?: string;
  note?: string;
}

export interface DeliveryArea {
  id: string;
  name: string;
  city: string;
  eta: string;
  fee: number;
  minOrder: number;
}

export interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
  areaId: string;
}

export type OrderStatus = 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: OrderStatus;
  areaName: string;
  address: string;
  customerName: string;
  customerPhone: string;
  paymentMethod: 'Cash on Delivery' | 'UPI on Delivery';
  items: Array<{
    itemId: string;
    name: string;
    unitPrice: number | null;
    qty: number;
    sauce?: string;
    prep?: string;
    note?: string;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  hasCustomPricedItem: boolean;
}

export type AppView = 'home' | 'menu' | 'orders' | 'profile';
