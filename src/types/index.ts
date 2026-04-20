export enum BannerType {
  HERO = 'HERO',
  SECTION_SLIDER = 'SECTION_SLIDER'
}

export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PACKAGING = 'PACKAGING',
  ON_HOLD = 'ON_HOLD',
  IN_COURIER = 'IN_COURIER',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  RETURNED = 'RETURNED',
  COMPLETE = 'COMPLETE',
}

export interface GlobalSettings {
  id: number;
  logo_url: string;
  navbar_bg_color: string;
  topbar_text: string;
  footer_address: any;
  social_links: any;
  ui_strings?: any;
  footer_columns?: any;
  policy_content?: any;
  updated_at: string;
}

export interface Banner {
  id: number;
  image_url: string;
  category_name: string;
  category_link: string;
  type: BannerType;
  display_order: number;
  created_at: string;
}

export interface NavigationItem {
  id: number;
  label: string;
  href?: string;
  is_bold: boolean;
  is_red: boolean;
  parent_id?: number;
  display_order: number;
  parent?: NavigationItem;
  children?: NavigationItem[];
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  original_price?: number;
  cost_price?: number;
  description: string;
  short_description?: string;
  images: string[];
  tags: string[];
  subcategory?: string[];
  is_featured: boolean;
  is_sale: boolean;
  stock_quantity: number;
  brandId?: number;
  brand?: { id: number; name: string };
  categoryId?: number;
  category?: { id: number; name: string };
  productTypeId?: number;
  productType?: { id: number; name: string };
  sizes?: { id: number; value: string }[];
  collection_id?: number;
  collection_slug?: string;
  created_at: string;
  collections?: CollectionProduct[];
  reviews?: Review[];
}

export interface Collection {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  product_ids?: number[];
  products?: CollectionProduct[];
}

export interface CollectionProduct {
  product_id: number;
  collection_id: number;
  collection?: Collection;
  product?: Product;
}

export interface User {
  id: number;
  email: string;
  full_name?: string;
  role: Role;
  created_at: string;
  addresses?: Address[];
  orders?: Order[];
  reviews?: Review[];
  wishlist?: Wishlist[];
}

export interface Address {
  id: number;
  user_id: number;
  street: string;
  city: string;
  state: string;
  zip: string;
  is_default: boolean;
  user?: User;
}

export interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: OrderStatus;
  tracking_id?: string;
  promo_id?: number;
  address_id?: number;
  created_at: string;
  promo?: PromoCode;
  user?: User;
  items?: OrderItem[];
  address?: Address;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  cost_price?: number;
  order?: Order;
  product?: Product;
}

export interface Wishlist {
  user_id: number;
  product_id: number;
  product?: Product;
  user?: User;
}

export interface PromoCode {
  id: number;
  code: string;
  discount_fixed?: number;
  discount_pct?: number;
  min_order_value?: number;
  expires_at: string;
  orders?: Order[];
}

export interface Review {
  id: number;
  product_id?: number;
  user_id?: number;
  user: any; // Can be a string name or a User object
  rating: number;
  comment: string;
  date?: string;
  verified?: boolean;
  created_at?: string;
  product?: Product;
}

export interface Visitor {
  id: number;
  session_id: string;
  user_id?: number;
  ip_address?: string;
  first_visit: string;
  last_visit: string;
  visits?: PageVisit[];
}

export interface PageVisit {
  id: number;
  visitor_id: number;
  visitor?: Visitor;
  page_url: string;
  duration: number;
  visited_at: string;
}

// --- Request DTOs (from Swagger) ---

export interface RegisterDto {
  email: string;
  password?: string;
  full_name?: string;
}

export interface LoginDto {
  email: string;
  password?: string;
}

export interface UpdateProfileDto {
  full_name?: string;
  email?: string;
  password?: string;
}

export interface CreateAddressDto {
  street: string;
  city: string;
  state: string;
  zip: string;
  is_default: boolean;
}

export interface UpdateAddressDto extends Partial<CreateAddressDto> {}

export interface CreateProductDto {
  name: string;
  slug: string;
  price: number;
  original_price?: number;
  cost_price?: number;
  description: string;
  images: string[];
  tags: string[];
  is_featured?: boolean;
  is_sale?: boolean;
  stock_quantity?: number;
  brandId?: number;
  categoryId?: number;
  productTypeId?: number;
  sizeIds?: number[];
  collection_id?: number;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {}

export interface CreateCollectionDto {
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  product_ids?: number[];
}

export interface UpdateCollectionDto extends Partial<CreateCollectionDto> {}

export interface CreateFaqDto {
  question: string;
  answer: string;
  is_active?: boolean;
}

export interface UpdateFaqDto extends Partial<CreateFaqDto> {}

export interface OrderItemDto {
  productId: number;
  quantity: number;
}

export interface CreateOrderDto {
  items: OrderItemDto[];
  addressId: number;
  promoCode?: string;
}

export interface CreateNavigationDto {
  label: string;
  href?: string;
  is_bold?: boolean;
  is_red?: boolean;
  parent_id?: number;
  display_order?: number;
}

export interface UpdateNavigationDto extends Partial<CreateNavigationDto> {}

export interface UpdateSettingsDto {
  logo_url?: string;
  navbar_bg_color?: string;
  topbar_text?: string;
  footer_address?: any;
  social_links?: any;
  ui_strings?: any;
  footer_columns?: any;
  policy_content?: any;
}

export interface CreatePromoCodeDto {
  code: string;
  discount_fixed?: number;
  discount_pct?: number;
  min_order_value?: number;
  expires_at: string;
}

export interface CreateBannerDto {
  image_url: string;
  category_name: string;
  category_link: string;
  type: BannerType;
  display_order?: number;
}

export interface UpdateBannerDto extends Partial<CreateBannerDto> {}

// --- New Filter Entities ---

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logo_url?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface ProductType {
  id: number;
  name: string;
  slug: string;
}

export interface Size {
  id: number;
  value: string;
}

export interface CollectionFilters {
  brands: Brand[];
  categories: Category[];
  productTypes: ProductType[];
  sizes: Size[];
  priceRange: {
    min: number;
    max: number;
  };
}

// --- Admin Filter DTOs ---

export interface CreateBrandDto {
  name: string;
  slug: string;
  logo_url?: string;
}

export interface UpdateBrandDto extends Partial<CreateBrandDto> {}

export interface CreateCategoryDto {
  name: string;
  slug: string;
}

export interface UpdateCategoryDto extends Partial<CreateCategoryDto> {}

export interface CreateProductTypeDto {
  name: string;
  slug: string;
}

export interface UpdateProductTypeDto extends Partial<CreateProductTypeDto> {}

export interface CreateSizeDto {
  value: string;
}

export interface UpdateSizeDto extends Partial<CreateSizeDto> {}

export interface TrackVisitDto {
  sessionId: string;
  pageUrl: string;
  duration: number;
}

// --- Order DTOs (from Swagger) ---

export interface OrderItemDto {
  productId: number;
  quantity: number;
}

export interface CreateOrderDto {
  items: OrderItemDto[];
  addressId: number;
  promoCode?: string;
}

