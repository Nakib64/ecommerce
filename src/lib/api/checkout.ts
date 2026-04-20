import api from './client';
import { CreateOrderDto, Order } from '../../types';

export const placeOrder = async (data: CreateOrderDto): Promise<Order> => {
  const response = await api.post('/orders', data);
  return response.data;
};

export const validatePromo = async (code: string, orderTotal: number): Promise<any> => {
  const response = await api.post('/orders/validate-promo', { code, orderTotal });
  return response.data;
};

export const syncCart = async (items: any[]): Promise<void> => {
  // Placeholder for server-side cart persistence
  // In the current backend, guest carts are usually handled at checkout (placeOrder),
  // but this function provides the hook needed for AuthModal/CartContext.
  console.log("Syncing cart items with server:", items);
  return Promise.resolve();
};
