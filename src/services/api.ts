import axios from 'axios';
import { Product, ProductCreate, ProductUpdate, Order, OrderCreate } from '@/types';

// Read the backend URL from environment, fallback to localhost:7000 if not defined
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:7000';

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  getProducts: async (search?: string, sortBy?: string, orderDirection?: string) => {
    const params: Record<string, string> = {};
    if (search) params.search = search;
    if (sortBy) params.sort_by = sortBy;
    if (orderDirection) params.order_direction = orderDirection;
    
    const response = await api.get<Product[]>('/products', { params });
    return response.data;
  },

  getProductById: async (id: number) => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  createProduct: async (product: ProductCreate) => {
    const response = await api.post<Product>('/products', product);
    return response.data;
  },

  updateProduct: async (id: number, product: ProductUpdate) => {
    const response = await api.put<Product>(`/products/${id}`, product);
    return response.data;
  },

  deleteProduct: async (id: number) => {
    const response = await api.delete<Product>(`/products/${id}`);
    return response.data;
  },
};

export const orderService = {
  placeOrder: async (order: OrderCreate) => {
    const response = await api.post<Order>('/orders', order);
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },
};

export default api;
