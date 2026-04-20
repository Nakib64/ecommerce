import api from './client';
import { Product, Collection, CollectionFilters } from '../../types';

export const getProducts = async (params?: any): Promise<{ items: Product[], total: number, page: number, limit: number }> => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const getSearchSuggestions = async (search: string): Promise<string[]> => {
  const response = await api.get('/products/search/suggestions', { params: { search } });
  return response.data;
};

export const getProductBySlug = async (slug: string): Promise<Product> => {
  const response = await api.get(`/products/${slug}`);
  return response.data;
};

export const getProductReviews = async (slug: string): Promise<any[]> => {
  const response = await api.get(`/products/${slug}/reviews`);
  return response.data;
};

export const addProductReview = async (slug: string, data: any): Promise<any> => {
  const response = await api.post(`/products/${slug}/reviews`, data);
  return response.data;
};

export const getCollections = async (): Promise<Collection[]> => {
  const response = await api.get('/collections');
  return response.data;
};

export const getCollectionBySlug = async (slug: string, params?: any): Promise<{ id: number, name: string, slug: string, products: any[], total: number, page: number, limit: number }> => {
  const response = await api.get(`/collections/${slug}`, { params });
  return response.data;
};

export const getCollectionFilters = async (slug: string): Promise<CollectionFilters> => {
  const response = await api.get(`/collections/${slug}/filters`);
  return response.data;
};

export const getGlobalFilters = async () => {
  const [brands, categories, types, sizes] = await Promise.all([
    api.get('/filters/brands'),
    api.get('/filters/categories'),
    api.get('/filters/types'),
    api.get('/filters/sizes'),
  ]);
  
  return {
    brands: brands.data,
    categories: categories.data,
    productTypes: types.data,
    sizes: sizes.data,
  };
};

// Public individual filter fetchers
export const getPublicBrands = async (): Promise<any[]> => {
  const response = await api.get('/filters/brands');
  return response.data;
};

export const getPublicCategories = async (): Promise<any[]> => {
  const response = await api.get('/filters/categories');
  return response.data;
};

export const getPublicProductTypes = async (): Promise<any[]> => {
  const response = await api.get('/filters/types');
  return response.data;
};

export const getPublicSizes = async (): Promise<any[]> => {
  const response = await api.get('/filters/sizes');
  return response.data;
};
