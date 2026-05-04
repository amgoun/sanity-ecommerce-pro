"use client";
import React from 'react';
import { ecommerceToasts, showToast, promiseToast } from '@/lib/toast';

const ToastDemo = () => {
  const handlePromiseDemo = async () => {
    const mockApiCall = new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.5 ? resolve("Success!") : reject(new Error("Failed!"));
      }, 2000);
    });

    try {
      await promiseToast(mockApiCall, {
        loading: "Processing your request...",
        success: "Request completed successfully!",
        error: "Request failed. Please try again."
      });
    } catch (error) {
      // Error is already handled by promiseToast
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">🎉 Toast Notifications Demo</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Basic Toasts */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Basic Toasts</h3>
          <button 
            onClick={() => showToast.success("Success message!")}
            className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Success Toast
          </button>
          <button 
            onClick={() => showToast.error("Error message!")}
            className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Error Toast
          </button>
          <button 
            onClick={() => showToast.warning("Warning message!")}
            className="w-full bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Warning Toast
          </button>
          <button 
            onClick={() => showToast.info("Info message!")}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Info Toast
          </button>
        </div>

        {/* E-commerce Toasts */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">E-commerce Actions</h3>
          <button 
            onClick={() => ecommerceToasts.addToCart("iPhone 15 Pro")}
            className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Add to Cart
          </button>
          <button 
            onClick={() => ecommerceToasts.addToWishlist("MacBook Pro")}
            className="w-full bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
          >
            Add to Wishlist
          </button>
          <button 
            onClick={() => ecommerceToasts.orderPlaced("ORD-12345")}
            className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Order Placed
          </button>
          <button 
            onClick={() => ecommerceToasts.paymentSuccess()}
            className="w-full bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
          >
            Payment Success
          </button>
        </div>

        {/* Special Toasts */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Special Features</h3>
          <button 
            onClick={() => ecommerceToasts.discountApplied("SAVE20", 25.99)}
            className="w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            Discount Applied
          </button>
          <button 
            onClick={() => ecommerceToasts.newsletterSubscribed()}
            className="w-full bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600"
          >
            Newsletter Subscribed
          </button>
          <button 
            onClick={() => ecommerceToasts.copied("Product Link")}
            className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Link Copied
          </button>
          <button 
            onClick={handlePromiseDemo}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded hover:from-purple-600 hover:to-pink-600"
          >
            Promise Toast Demo
          </button>
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold mb-2">🚀 Features Implemented:</h4>
        <ul className="text-sm space-y-1">
          <li>✅ Beautiful custom-styled toasts with NovaShop branding</li>
          <li>✅ E-commerce specific toast messages</li>
          <li>✅ Cart and wishlist action notifications</li>
          <li>✅ Payment flow notifications</li>
          <li>✅ Authentication success/error messages</li>
          <li>✅ Newsletter subscription feedback</li>
          <li>✅ Search error handling</li>
          <li>✅ Promise-based loading states</li>
          <li>✅ Mobile responsive design</li>
          <li>✅ Accessibility support</li>
        </ul>
      </div>
    </div>
  );
};

export default ToastDemo;
