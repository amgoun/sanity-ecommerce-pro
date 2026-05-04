import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ecommerceToasts } from '@/lib/toast';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  discountedPrice: number;
  quantity: number;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
}

export interface DiscountCode {
  _id: string;
  code: string;
  title: string;
  discountType: 'percentage' | 'fixed' | 'free_shipping';
  discountValue: number;
  minimumOrderAmount?: number;
  maximumDiscountAmount?: number;
  usageLimit?: number;
  usageCount: number;
  userUsageLimit?: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  applicableProducts: {
    type: 'all' | 'products' | 'categories' | 'brands';
    products?: string[];
    categories?: string[];
    brands?: string[];
  };
  affiliateInfo?: {
    isAffiliateCode: boolean;
    affiliateName?: string;
    affiliateEmail?: string;
    trackingId?: string;
  };
  landingPageInfo?: {
    isLandingPageCode: boolean;
    landingPageUrl?: string;
    campaignName?: string;
  };
  termsAndConditions?: string;
}

interface CartState {
  items: CartItem[];
  appliedDiscountCode: DiscountCode | null;
  discountAmount: number;
  addItemToCart: (item: CartItem) => void;
  removeItemFromCart: (id: string) => void;
  updateCartItemQuantity: (id: string, quantity: number) => void;
  removeAllItemsFromCart: () => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getSubtotalPrice: () => number;
  applyDiscountCode: (code: string) => Promise<{ success: boolean; message: string; discountCode?: DiscountCode }>;
  removeDiscountCode: () => void;
  getFinalTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedDiscountCode: null,
      discountAmount: 0,
      
      addItemToCart: (item) => {
        set((state) => {
          const existingItem = state.items.find((cartItem) => cartItem.id === item.id);
          
          if (existingItem) {
            ecommerceToasts.addToCart(item.title);
            return {
              items: state.items.map((cartItem) =>
                cartItem.id === item.id
                  ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                  : cartItem
              ),
            };
          } else {
            ecommerceToasts.addToCart(item.title);
            return {
              items: [...state.items, item],
            };
          }
        });
      },
      
      removeItemFromCart: (id) => {
        set((state) => {
          const item = state.items.find((item) => item.id === id);
          if (item) {
            ecommerceToasts.removeFromCart(item.title);
          }
          return {
            items: state.items.filter((item) => item.id !== id),
          };
        });
      },
      
      updateCartItemQuantity: (id, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },
      
      removeAllItemsFromCart: () => {
        set({ items: [] });
      },
      
      clearCart: () => {
        ecommerceToasts.cartCleared();
        set({ 
          items: [], 
          appliedDiscountCode: null, 
          discountAmount: 0 
        });
      },
      
      getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => {
          return total + item.discountedPrice * item.quantity;
        }, 0);
      },

      getSubtotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => {
          return total + item.discountedPrice * item.quantity;
        }, 0);
      },

      applyDiscountCode: async (code: string) => {
        try {
          // This would typically make an API call to validate the discount code
          // For now, we'll simulate the validation logic
          const response = await fetch('/api/validate-discount-code', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code, cartItems: get().items }),
          });

          if (!response.ok) {
            return { success: false, message: 'Invalid discount code' };
          }

          const data = await response.json();
          
          if (data.valid) {
            const { discountCode, discountAmount } = data;
            set({ 
              appliedDiscountCode: discountCode, 
              discountAmount 
            });
            return { 
              success: true, 
              message: `Discount code "${code}" applied successfully!`, 
              discountCode 
            };
          } else {
            return { success: false, message: data.message || 'Invalid discount code' };
          }
        } catch (error) {
          return { success: false, message: 'Error applying discount code' };
        }
      },

      removeDiscountCode: () => {
        set({ appliedDiscountCode: null, discountAmount: 0 });
      },

      getFinalTotal: () => {
        const { items, discountAmount } = get();
        const subtotal = items.reduce((total, item) => {
          return total + item.discountedPrice * item.quantity;
        }, 0);
        return Math.max(0, subtotal - discountAmount);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
