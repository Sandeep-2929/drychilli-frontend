export interface Product {
  id: number;
  name: string;
  description: string;
  price_per_kg: number;
  quantity_available: number;
  rating: number;
  spice_level: string;
  origin: string;
  image_url: string;
  stock_status: string;
}

export interface ProductCreate {
  name: string;
  description: string;
  price_per_kg: number;
  quantity_available: number;
  rating: number;
  spice_level: string;
  origin: string;
  image_url: string;
}

export interface ProductUpdate {
  name?: string;
  description?: string;
  price_per_kg?: number;
  quantity_available?: number;
  rating?: number;
  spice_level?: string;
  origin?: string;
  image_url?: string;
}

export interface OrderItemCreate {
  product_id: number;
  quantity: number;
}

export interface OrderCreate {
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  items: OrderItemCreate[];
}

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  total_price: number;
  status: string;
  created_at: string;
  items: OrderItem[];
}
