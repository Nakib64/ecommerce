import api from './client';
import { CreateAddressDto, UpdateAddressDto, Order } from '../../types';

export const getAddresses = async (): Promise<any[]> => {
  const response = await api.get('/user/addresses');
  return response.data;
};

export const addAddress = async (data: CreateAddressDto): Promise<any> => {
  const response = await api.post('/user/addresses', data);
  return response.data;
};

export const updateAddress = async (id: number, data: UpdateAddressDto): Promise<any> => {
  const response = await api.patch(`/user/addresses/${id}`, data);
  return response.data;
};

export const deleteAddress = async (id: number): Promise<void> => {
  await api.delete(`/user/addresses/${id}`);
};

export const getWishlist = async (): Promise<any[]> => {
  const response = await api.get('/user/wishlist');
  return response.data;
};

export const toggleWishlist = async (productId: number | string): Promise<void> => {
  await api.post('/user/wishlist', { productId: Number(productId) });
};

export const addToWishlist = toggleWishlist;

export const getUserOrders = async (status?: string): Promise<Order[]> => {
  const response = await api.get('/user/orders', { params: { status } });
  return response.data;
};

export const getUserOrder = async (id: number): Promise<Order> => {
  const response = await api.get(`/user/orders/${id}`);
  return response.data;
};
