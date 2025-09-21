import { create } from 'zustand';
import { Product } from '@/types/product';

interface QuickViewState {
  value: Product;
  updateQuickView: (product: Product) => void;
  resetQuickView: () => void;
}

const initialProduct: Product = {
  title: "",
  reviews: 0,
  price: 0,
  discountedPrice: 0,
  img: "",
  id: 0,
  images: [],
  imgs: { thumbnails: [], previews: [] },
};

export const useQuickViewStore = create<QuickViewState>((set) => ({
  value: initialProduct,
  
  updateQuickView: (product) => {
    set({ value: product });
  },
  
  resetQuickView: () => {
    set({ value: initialProduct });
  },
}));
