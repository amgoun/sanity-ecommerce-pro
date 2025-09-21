import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WishListItem {
  id: number;
  title: string;
  price: number;
  discountedPrice: number;
  quantity: number;
  status?: string;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
}

interface WishlistState {
  items: WishListItem[];
  addItemToWishlist: (item: WishListItem) => void;
  removeItemFromWishlist: (id: number) => void;
  removeAllItemsFromWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      
      addItemToWishlist: (item) => {
        set((state) => {
          const existingItem = state.items.find((wishlistItem) => wishlistItem.id === item.id);
          
          if (existingItem) {
            return {
              items: state.items.map((wishlistItem) =>
                wishlistItem.id === item.id
                  ? { ...wishlistItem, quantity: wishlistItem.quantity + item.quantity }
                  : wishlistItem
              ),
            };
          } else {
            return {
              items: [...state.items, item],
            };
          }
        });
      },
      
      removeItemFromWishlist: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
      
      removeAllItemsFromWishlist: () => {
        set({ items: [] });
      },
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
