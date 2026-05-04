"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import SingleOrder from "@/components/Orders/SingleOrder";
import { Metadata } from "next";

const GuestOrdersPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/guest-orders?email=${encodeURIComponent(email)}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Breadcrumb title={"Guest Order Lookup"} pages={["Guest Order Lookup"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[600px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="bg-white shadow-1 rounded-[10px] p-6 sm:p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-dark mb-2">Lookup Your Orders</h1>
              <p className="text-gray-600">
                Enter your email address to view your order history
              </p>
            </div>

            <form onSubmit={handleLookup} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                className="w-full flex justify-center items-center font-medium text-white bg-blue py-3 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Looking up orders...
                  </div>
                ) : (
                  "Lookup Orders"
                )}
              </button>
            </form>

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            {orders.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-dark mb-4">Your Orders</h2>
                
                {/* Transform orders to match SingleOrder component format */}
                {(() => {
                  const transformedOrders = orders.map((order) => ({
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
                    fullOrder: order
                  }));

                  return (
                    <div className="w-full overflow-x-auto">
                      <div className="min-w-[770px]">
                        {/* Header row */}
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

                        {/* Desktop view */}
                        {transformedOrders.map((orderItem, key) => (
                          <SingleOrder key={orderItem.orderId || key} orderItem={orderItem} smallView={false} />
                        ))}

                        {/* Mobile view */}
                        {transformedOrders.map((orderItem, key) => (
                          <SingleOrder key={`mobile-${orderItem.orderId || key}`} orderItem={orderItem} smallView={true} />
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {orders.length === 0 && !loading && !error && email && (
              <div className="mt-8 text-center">
                <p className="text-gray-500">No orders found for this email address.</p>
              </div>
            )}

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?{" "}
                <a href="/signup" className="text-blue hover:text-blue-dark">
                  Create one here
                </a>{" "}
                to easily track your orders.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GuestOrdersPage;
