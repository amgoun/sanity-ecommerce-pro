"use client";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import SingleOrder from "./SingleOrder";
import ordersData from "./ordersData";

interface Order {
  _id: string;
  orderNumber: string;
  customer: {
    email: string;
    firstName?: string;
    lastName?: string;
  };
  items: Array<{
    product: {
      _id: string;
      name: string;
      slug: { current: string };
      images: Array<{ url: string }>;
    };
    quantity: number;
    price: number;
    total: number;
  }>;
  pricing: {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  shippingMethod: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

const Orders = () => {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Redirect to login if user is not authenticated
    if (isLoaded && !user) {
      router.push('/signin?redirect_url=/orders');
      return;
    }

    // Only fetch orders if user is authenticated
    if (isLoaded && user) {
      fetchOrders();
    }
  }, [isLoaded, user, router]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/orders');
      
      if (!response.ok) {
        const errorData = await response.json();
        if (errorData.requiresAuth) {
          // User needs to be authenticated
          router.push('/signin?redirect_url=/orders');
          return;
        }
        throw new Error(errorData.error || 'Failed to fetch orders');
      }
      
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
      // Fallback to static data for demo purposes
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // Transform Sanity orders to match the expected format
  const transformedOrders = orders.length > 0 ? orders.map((order) => ({
    orderId: order.orderNumber || order._id,
    createdAt: new Date(order.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    status: order.status,
    total: `$${order.pricing.total.toFixed(2)}`,
    title: order.items.length > 1 
      ? `${order.items[0]?.product?.title || 'Product'} +${order.items.length - 1} more`
      : order.items[0]?.product?.title || 'Unknown Product',
    // Include full order data for details modal
    fullOrder: order
  })) : [];

  // Use static data if no real orders are available
  const displayOrders = transformedOrders.length > 0 ? transformedOrders : ordersData;

  // Show loading while Clerk is loading
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-3 text-gray-600">Loading...</span>
      </div>
    );
  }

  // Show loading while fetching orders
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-3 text-gray-600">Loading your orders...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">
          <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p className="text-lg font-medium">Unable to load orders</p>
          <p className="text-sm text-gray-500 mt-2">{error}</p>
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-blue text-white rounded-md hover:bg-blue-dark transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="w-full overflow-x-auto">
        <div className="min-w-[770px]">
          {/* Header row - only show if there are orders */}
          {displayOrders.length > 0 && (
            <div className="items-center justify-between py-4.5 px-7.5 hidden md:flex border-b border-gray-3">
              <div className="min-w-[111px]">
                <p className="text-custom-sm font-medium text-dark">Order</p>
              </div>
              <div className="min-w-[175px]">
                <p className="text-custom-sm font-medium text-dark">Date</p>
              </div>
              <div className="min-w-[128px]">
                <p className="text-custom-sm font-medium text-dark">Status</p>
              </div>
              <div className="min-w-[213px]">
                <p className="text-custom-sm font-medium text-dark">Items</p>
              </div>
              <div className="min-w-[113px]">
                <p className="text-custom-sm font-medium text-dark">Total</p>
              </div>
              <div className="min-w-[113px]">
                <p className="text-custom-sm font-medium text-dark">Actions</p>
              </div>
            </div>
          )}

          {/* Desktop view */}
          {displayOrders.length > 0 ? (
            displayOrders.map((orderItem, key) => (
              <SingleOrder key={orderItem.orderId || key} orderItem={orderItem} smallView={false} />
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
              <p className="text-gray-500 mb-6">You haven't placed any orders yet. Start shopping to see your orders here.</p>
              <a 
                href="/shop-with-sidebar" 
                className="inline-flex items-center px-6 py-3 bg-blue text-white font-medium rounded-md hover:bg-blue-dark transition-colors"
              >
                Start Shopping
              </a>
            </div>
          )}
        </div>

        {/* Mobile view */}
        {displayOrders.length > 0 &&
          displayOrders.map((orderItem, key) => (
            <SingleOrder key={`mobile-${orderItem.orderId || key}`} orderItem={orderItem} smallView={true} />
          ))}
      </div>
    </>
  );
};

export default Orders;
