import api from './client';
import { User, LoginDto, RegisterDto, UpdateProfileDto } from '../../types';

export const getMe = async (): Promise<User> => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const login = async (credentials: LoginDto): Promise<{ user: User }> => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (userData: RegisterDto): Promise<{ user: User }> => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};

export const updateProfile = async (data: UpdateProfileDto): Promise<User> => {
  const response = await api.patch('/user/profile', data);
  return response.data;
};
