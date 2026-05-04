export type Product = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
  price: number;
  discountedPrice?: number;
  sku?: string;
  stock: number;
  category?: string;
  categorySlug?: string;
  brand?: string;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
  averageRating: number;
  totalReviews: number;
  isFeatured: boolean;
  isOnSale: boolean;
  tags?: string[];
  publishedAt: string;
  // Business Logic Fields
  salesCount: number;
  isBestSeller: boolean;
  isNewArrival: boolean;
  promotionPriority: number;
};

// Legacy type for backward compatibility
export type LegacyProduct = {
  title: string;
  reviews: number;
  price: number;
  discountedPrice: number;
  id: number;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
};
