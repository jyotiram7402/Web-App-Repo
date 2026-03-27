export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  original_price: number;
  discount_percent: number;
  description: string;
  short_description: string;
  category: 'men' | 'women' | 'unisex' | 'luxury';
  fragrance_type: 'woody' | 'floral' | 'citrus' | 'oriental' | 'fresh' | 'aquatic';
  top_notes: string[];
  middle_notes: string[];
  base_notes: string[];
  size_ml: number;
  images: string[];
  rating: number;
  review_count: number;
  is_new: boolean;
  is_bestseller: boolean;
  in_stock: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  customer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export type Category = 'all' | 'men' | 'women' | 'unisex' | 'luxury';
export type FragranceType = 'all' | 'woody' | 'floral' | 'citrus' | 'oriental' | 'fresh' | 'aquatic';
export type SortOption = 'newest' | 'price-low' | 'price-high' | 'rating' | 'popular';
