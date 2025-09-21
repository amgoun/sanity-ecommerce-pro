import { create } from 'zustand';
import { Product } from '@/types/product';

interface ProductDetailsState {
  value: Product;
  updateProductDetails: (product: Product) => void;
}

const initialProduct: Product = {
  title: "",
  reviews: 0,
  price: 0,
  discountedPrice: 0,
  img: "",
  images: [],
  id: 0,
  imgs: { thumbnails: [], previews: [] },
};

export const useProductDetailsStore = create<ProductDetailsState>((set) => ({
  value: initialProduct,
  
  updateProductDetails: (product) => {
    set({ value: product });
  },
}));
