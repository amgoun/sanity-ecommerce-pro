import { toast, ToastOptions, Id } from 'react-toastify';

// Default toast configuration
const defaultOptions: ToastOptions = {
  position: "top-right",
  autoClose: 4000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
};

// Custom toast functions with NovaShop branding
export const showToast = {
  // Success toasts
  success: (message: string, options?: ToastOptions): Id => {
    return toast.success(message, {
      ...defaultOptions,
      ...options,
      className: 'toast-success',
    });
  },

  // Error toasts
  error: (message: string, options?: ToastOptions): Id => {
    return toast.error(message, {
      ...defaultOptions,
      autoClose: 6000, // Longer for errors
      ...options,
      className: 'toast-error',
    });
  },

  // Warning toasts
  warning: (message: string, options?: ToastOptions): Id => {
    return toast.warning(message, {
      ...defaultOptions,
      ...options,
      className: 'toast-warning',
    });
  },

  // Info toasts
  info: (message: string, options?: ToastOptions): Id => {
    return toast.info(message, {
      ...defaultOptions,
      ...options,
      className: 'toast-info',
    });
  },

  // Loading toast (returns toast ID for updating)
  loading: (message: string = "Loading...", options?: ToastOptions): Id => {
    return toast.loading(message, {
      ...defaultOptions,
      autoClose: false,
      closeOnClick: false,
      ...options,
      className: 'toast-loading',
    });
  },

  // Update existing toast (useful for loading states)
  update: (toastId: Id, message: string, type: 'success' | 'error' | 'warning' | 'info', options?: ToastOptions) => {
    toast.update(toastId, {
      render: message,
      type: type,
      isLoading: false,
      autoClose: 4000,
      ...options,
    });
  },

  // Dismiss toast
  dismiss: (toastId?: Id) => {
    if (toastId) {
      toast.dismiss(toastId);
    } else {
      toast.dismiss();
    }
  },
};

// E-commerce specific toast messages
export const ecommerceToasts = {
  // Cart actions
  addToCart: (productName: string) => 
    showToast.success(`🛒 ${productName} added to cart!`),
  
  removeFromCart: (productName: string) => 
    showToast.info(`🗑️ ${productName} removed from cart`),
  
  cartCleared: () => 
    showToast.info('🧹 Cart cleared'),

  // Wishlist actions
  addToWishlist: (productName: string) => 
    showToast.success(`❤️ ${productName} added to wishlist!`),
  
  removeFromWishlist: (productName: string) => 
    showToast.info(`💔 ${productName} removed from wishlist`),

  // Order actions
  orderPlaced: (orderNumber: string) => 
    showToast.success(`🎉 Order ${orderNumber} placed successfully!`, { autoClose: 6000 }),
  
  orderFailed: () => 
    showToast.error('❌ Order failed. Please try again.'),
  
  paymentSuccess: () => 
    showToast.success('💳 Payment processed successfully!'),
  
  paymentFailed: () => 
    showToast.error('💳 Payment failed. Please check your details.'),

  // Account actions
  loginSuccess: (name?: string) => 
    showToast.success(`👋 Welcome back${name ? `, ${name}` : ''}!`),
  
  logoutSuccess: () => 
    showToast.info('👋 Logged out successfully'),
  
  signupSuccess: () => 
    showToast.success('🎉 Account created successfully!'),

  // Email actions
  emailSent: () => 
    showToast.success('📧 Email sent successfully!'),
  
  emailFailed: () => 
    showToast.error('📧 Failed to send email. Please try again.'),
  
  newsletterSubscribed: () => 
    showToast.success('📬 Successfully subscribed to newsletter!'),

  // Search actions
  noResults: (query: string) => 
    showToast.warning(`🔍 No results found for "${query}"`),
  
  searchError: () => 
    showToast.error('🔍 Search failed. Please try again.'),

  // Discount codes
  discountApplied: (code: string, amount: number) => 
    showToast.success(`🎫 Discount code "${code}" applied! Saved $${amount.toFixed(2)}`),
  
  discountRemoved: () => 
    showToast.info('🎫 Discount code removed'),
  
  invalidDiscount: () => 
    showToast.error('🎫 Invalid or expired discount code'),

  // Stock alerts
  lowStock: (productName: string, remaining: number) => 
    showToast.warning(`⚠️ Only ${remaining} left of ${productName}!`),
  
  outOfStock: (productName: string) => 
    showToast.error(`❌ ${productName} is out of stock`),

  // General actions
  copied: (item: string = "Link") => 
    showToast.success(`📋 ${item} copied to clipboard!`),
  
  saved: (item: string = "Changes") => 
    showToast.success(`💾 ${item} saved successfully!`),
  
  deleted: (item: string = "Item") => 
    showToast.info(`🗑️ ${item} deleted`),

  // Network errors
  networkError: () => 
    showToast.error('🌐 Network error. Please check your connection.'),
  
  serverError: () => 
    showToast.error('🔧 Server error. Please try again later.'),

  // Loading states
  processing: () => 
    showToast.loading('⏳ Processing...'),
  
  uploading: () => 
    showToast.loading('📤 Uploading...'),
  
  loading: (message: string = "Loading...") => 
    showToast.loading(`⏳ ${message}`),
};

// Utility function for promise-based toasts
export const promiseToast = async <T>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string;
    error: string;
  }
): Promise<T> => {
  const toastId = showToast.loading(messages.loading);
  
  try {
    const result = await promise;
    showToast.update(toastId, messages.success, 'success');
    return result;
  } catch (error) {
    showToast.update(toastId, messages.error, 'error');
    throw error;
  }
};
