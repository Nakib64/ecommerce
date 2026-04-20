import api from './client';
import { 
  User, Product, Collection, FAQ, Order, GlobalSettings, Banner,
  CreateProductDto, UpdateProductDto, CreateCollectionDto, UpdateCollectionDto,
  CreateFaqDto, UpdateFaqDto, CreatePromoCodeDto, CreateBannerDto, UpdateBannerDto,
  UpdateSettingsDto
} from '../../types';

// Admin Users
export const getAdminUsers = async (page = 1, limit = 10): Promise<any> => {
  const response = await api.get('/admin/users', { params: { page, limit } });
  return response.data;
};

export const getAdminUserById = async (id: number): Promise<User> => {
  const response = await api.get(`/admin/users/${id}`);
  return response.data;
};

// Admin Products
export const getAdminProducts = async (params?: any): Promise<{ items: Product[]; total: number }> => {
  const response = await api.get('/admin/products', { params });
  return response.data;
};

export const getAdminProductById = async (id: number): Promise<Product> => {
  const response = await api.get(`/admin/products/${id}`);
  return response.data;
};

export const createAdminProduct = async (data: FormData): Promise<Product> => {
  const response = await api.post('/admin/products', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const updateAdminProduct = async (id: number, data: FormData): Promise<Product> => {
  const response = await api.patch(`/admin/products/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const deleteAdminProduct = async (id: number): Promise<void> => {
  await api.delete(`/admin/products/${id}`);
};

// Admin Collections
export const getAdminCollections = async (): Promise<Collection[]> => {
  const response = await api.get('/admin/collections');
  return response.data;
};

export const createAdminCollection = async (data: CreateCollectionDto): Promise<Collection> => {
  const response = await api.post('/admin/collections', data);
  return response.data;
};

export const updateAdminCollection = async (id: number, data: UpdateCollectionDto): Promise<Collection> => {
  const response = await api.patch(`/admin/collections/${id}`, data);
  return response.data;
};

export const deleteAdminCollection = async (id: number): Promise<void> => {
  await api.delete(`/admin/collections/${id}`);
};

// Admin Orders
export const getAdminOrders = async (params?: any): Promise<any> => {
  const response = await api.get('/admin/orders', { params });
  return response.data;
};

export const getAdminOrderById = async (id: number): Promise<any> => {
  const response = await api.get(`/admin/orders/${id}`);
  return response.data;
};

export const getAdminOrdersSummary = async (): Promise<Record<string, number>> => {
  const response = await api.get('/admin/orders/summary');
  return response.data;
};

export const updateAdminOrderStatus = async (id: number, status: string, tracking_id?: string): Promise<any> => {
  const response = await api.patch(`/admin/orders/${id}`, { status, ...(tracking_id !== undefined && { tracking_id }) });
  return response.data;
};

// Admin FAQs
export const getAdminFaqs = async (): Promise<FAQ[]> => {
  const response = await api.get('/admin/faqs');
  return response.data;
};

export const createAdminFaq = async (data: CreateFaqDto): Promise<FAQ> => {
  const response = await api.post('/admin/faqs', data);
  return response.data;
};

export const updateAdminFaq = async (id: number, data: UpdateFaqDto): Promise<FAQ> => {
  const response = await api.patch(`/admin/faqs/${id}`, data);
  return response.data;
};

export const deleteAdminFaq = async (id: number): Promise<void> => {
  await api.delete(`/admin/faqs/${id}`);
};

// Admin Promo Codes
export const getAdminPromoCodes = async (): Promise<any[]> => {
  const response = await api.get('/admin/promo-codes');
  return response.data;
};

export const createAdminPromoCode = async (data: CreatePromoCodeDto): Promise<any> => {
  const response = await api.post('/admin/promo-codes', data);
  return response.data;
};

export const deleteAdminPromoCode = async (id: number): Promise<void> => {
  await api.delete(`/admin/promo-codes/${id}`);
};

// Admin Banners
export const getAdminBanners = async (): Promise<Banner[]> => {
  const response = await api.get('/admin/banners');
  return response.data;
};

export const createAdminBanner = async (data: CreateBannerDto): Promise<Banner> => {
  const response = await api.post('/admin/banners', data);
  return response.data;
};

export const updateAdminBanner = async (id: number, data: UpdateBannerDto): Promise<Banner> => {
  const response = await api.patch(`/admin/banners/${id}`, data);
  return response.data;
};

export const deleteAdminBanner = async (id: number): Promise<void> => {
  await api.delete(`/admin/banners/${id}`);
};

// Admin Settings
export const getAdminSettings = async (): Promise<GlobalSettings> => {
  const response = await api.get('/admin/settings');
  return response.data;
};

export const updateAdminSettings = async (data: UpdateSettingsDto): Promise<GlobalSettings> => {
  const response = await api.patch('/admin/settings', data);
  return response.data;
};

// Admin Analytics
export const getAdminAnalyticsSummary = async (): Promise<any> => {
  const response = await api.get('/admin/analytics/summary');
  return response.data;
};

export const getAdminAnalyticsChart = async (type: string, period = '7d'): Promise<string> => {
  const response = await api.get(`/admin/analytics/charts/${type}.svg`, { params: { period } });
  return response.data;
};

// Admin Filters
export const getAdminBrands = async (): Promise<any[]> => {
  const response = await api.get('/admin/filters/brands');
  return response.data;
};

export const createAdminBrand = async (data: any): Promise<any> => {
  const response = await api.post('/admin/filters/brands', data);
  return response.data;
};

export const updateAdminBrand = async (id: number, data: any): Promise<any> => {
  const response = await api.patch(`/admin/filters/brands/${id}`, data);
  return response.data;
};

export const deleteAdminBrand = async (id: number): Promise<void> => {
  await api.delete(`/admin/filters/brands/${id}`);
};

export const getAdminCategories = async (): Promise<any[]> => {
  const response = await api.get('/admin/filters/categories');
  return response.data;
};

export const createAdminCategory = async (data: any): Promise<any> => {
  const response = await api.post('/admin/filters/categories', data);
  return response.data;
};

export const updateAdminCategory = async (id: number, data: any): Promise<any> => {
  const response = await api.patch(`/admin/filters/categories/${id}`, data);
  return response.data;
};

export const deleteAdminCategory = async (id: number): Promise<void> => {
  await api.delete(`/admin/filters/categories/${id}`);
};

export const getAdminSizes = async (): Promise<any[]> => {
  const response = await api.get('/admin/filters/sizes');
  return response.data;
};

export const createAdminSize = async (data: any): Promise<any> => {
  const response = await api.post('/admin/filters/sizes', data);
  return response.data;
};

export const updateAdminSize = async (id: number, data: any): Promise<any> => {
  const response = await api.patch(`/admin/filters/sizes/${id}`, data);
  return response.data;
};

export const deleteAdminSize = async (id: number): Promise<void> => {
  await api.delete(`/admin/filters/sizes/${id}`);
};

// Admin Product Types
export const getAdminTypes = async (): Promise<any[]> => {
  const response = await api.get('/admin/filters/types');
  return response.data;
};

export const createAdminType = async (data: any): Promise<any> => {
  const response = await api.post('/admin/filters/types', data);
  return response.data;
};

export const updateAdminType = async (id: number, data: any): Promise<any> => {
  const response = await api.patch(`/admin/filters/types/${id}`, data);
  return response.data;
};

export const deleteAdminType = async (id: number): Promise<void> => {
  await api.delete(`/admin/filters/types/${id}`);
};
