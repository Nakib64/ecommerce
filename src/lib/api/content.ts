import api from './client';
import { Banner, FAQ, GlobalSettings, CreateNavigationDto, UpdateNavigationDto } from '../../types';

export const getBanners = async (type?: string): Promise<Banner[]> => {
  const response = await api.get('/banners', { params: { type } });
  return response.data;
};

export const getFaqs = async (): Promise<FAQ[]> => {
  const response = await api.get('/faqs');
  return response.data;
};

export const getSettings = async (): Promise<GlobalSettings> => {
  const response = await api.get('/settings');
  return response.data;
};

export const getNavLinks = async (): Promise<any[]> => {
  const response = await api.get('/navigation');
  return response.data;
};

export const createNavigationLink = async (data: CreateNavigationDto): Promise<any> => {
  const response = await api.post('/navigation', data);
  return response.data;
};

export const updateNavigationLink = async (id: number, data: UpdateNavigationDto): Promise<any> => {
  const response = await api.patch(`/navigation/${id}`, data);
  return response.data;
};

export const deleteNavigationLink = async (id: number): Promise<void> => {
  await api.delete(`/navigation/${id}`);
};

export const trackVisit = async (data: { sessionId: string; pageUrl: string; duration: number }): Promise<void> => {
  await api.post('/analytics/track', data);
};

export const uploadImage = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const getLandingPage = async (): Promise<any> => {
  const response = await api.get('/landing-page');
  return response.data;
};

export const updateAdminLandingPage = async (data: any): Promise<any> => {
  const response = await api.patch('/admin/landing-page', data);
  return response.data;
};
