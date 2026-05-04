"use client";
import React, { useState } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useUser } from "@clerk/nextjs";
import { useCartStore } from "@/stores/cartStore";
import { ecommerceToasts, promiseToast } from "@/lib/toast";

interface StripePaymentFormProps {
  clientSecret: string;
  paymentIntentId?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const StripePaymentForm = ({ clientSecret, paymentIntentId, onSuccess, onError }: StripePaymentFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useUser();
  const { getFinalTotal, clearCart } = useCartStore();
  
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [customerEmail, setCustomerEmail] = useState<string>("");

  const totalAmount = getFinalTotal();

  const createOrder = async () => {
    const cartItems = useCartStore.getState().items;
    
    if (cartItems.length === 0) {
      throw new Error('No items in cart');
    }

    const orderData = {
      items: cartItems.map(item => ({
        productId: item.id,
        title: item.title, // Include product title for order records
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      })),
      pricing: {
        subtotal: totalAmount,
        shipping: 0, // You can add shipping calculation here
        tax: 0, // You can add tax calculation here
        total: totalAmount
      },
      paymentMethod: 'stripe',
      shippingMethod: 'standard',
      shippingAddress: {
        street: 'Default Street', // You can get this from a form or user profile
        city: 'Default City',
        state: 'Default State',
        zipCode: '12345',
        country: 'Default Country'
      },
      billingAddress: {
        street: 'Default Street', // You can get this from a form or user profile
        city: 'Default City',
        state: 'Default State',
        zipCode: '12345',
        country: 'Default Country'
      },
      paymentIntentId: paymentIntentId,
      customerEmail: user?.emailAddresses[0]?.emailAddress || customerEmail // Use user email or collected email
    };

    console.log('Sending order data to API:', orderData);

    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Order creation failed:', errorData);
      throw new Error(`Failed to create order: ${errorData.error || 'Unknown error'}`);
    }

    const result = await response.json();
    console.log('Order creation response:', result);
    return result;
  };

  const updateOrderStatus = async (orderId: string, status: 'paid' | 'failed') => {
    const response = await fetch('/api/orders/update-status', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ orderId, status }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Failed to update order status: ${errorData.error || 'Unknown error'}`);
    }

    return response.json();
  };

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMessage(null);

    if (!stripe || !elements || !clientSecret) {
      const error = "Stripe or elements not loaded";
      setErrorMessage(error);
      ecommerceToasts.error(error);
      setLoading(false);
      return;
    }

    // Create a pending order FIRST, before payment confirmation
    let orderId = null;
    const processingToast = ecommerceToasts.processing();
    
    try {
      console.log('Creating pending order BEFORE payment confirmation:', {
        customerEmail: user?.emailAddresses[0]?.emailAddress || customerEmail,
        paymentIntentId,
        cartItems: useCartStore.getState().items
      });
      
      const orderResult = await createOrder();
      orderId = orderResult.order._id;
      console.log('Pending order created successfully:', orderResult);
    } catch (orderError) {
      console.error('Error creating pending order:', orderError);
      const error = "Failed to create order. Please try again.";
      setErrorMessage(error);
      ecommerceToasts.dismiss(processingToast);
      ecommerceToasts.orderFailed();
      setLoading(false);
      return;
    }

    const { error: submitError } = await elements.submit();
    if (submitError) {
      const error = submitError.message || "Error submitting payment details";
      setErrorMessage(error);
      ecommerceToasts.dismiss(processingToast);
      ecommerceToasts.error(error);
      setLoading(false);
      return;
    }

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (confirmError) {
      // Payment failed - update order status to failed
      if (orderId) {
        try {
          await updateOrderStatus(orderId, 'failed');
          console.log('Order status updated to failed');
        } catch (updateError) {
          console.error('Error updating order status to failed:', updateError);
        }
      }
      
      const error = confirmError.message || "Error confirming payment";
      setErrorMessage(error);
      ecommerceToasts.dismiss(processingToast);
      ecommerceToasts.paymentFailed();
      setLoading(false);
      onError?.(confirmError.message || "Payment failed");
      return;
    }

    // Payment successful - update order status to paid
    if (orderId) {
      try {
        await updateOrderStatus(orderId, 'paid');
        console.log('Order status updated to paid');
      } catch (updateError) {
        console.error('Error updating order status to paid:', updateError);
      }
    }

    console.log("Payment successful!");
    
    // Show success notifications
    ecommerceToasts.dismiss(processingToast);
    ecommerceToasts.paymentSuccess();
    if (orderId) {
      ecommerceToasts.orderPlaced(orderId.slice(-8)); // Show last 8 chars of order ID
    }
    
    clearCart(); // Clear the cart after successful payment
    onSuccess?.();
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {errorMessage}
        </div>
      )}

      {/* Email input for guest users */}
      {!user && (
        <div>
          <label htmlFor="customer-email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="customer-email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            We'll use this to send you order confirmation and tracking information.
          </p>
        </div>
      )}

      <div className="border border-gray-3 rounded-md p-4">
        <PaymentElement 
          options={{
            layout: 'tabs'
          }}
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!stripe || loading || !clientSecret || (!user && !customerEmail)}
        className="w-full flex justify-center items-center font-medium text-white bg-blue py-3 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Processing...
          </div>
        ) : (
          `Pay $${totalAmount.toFixed(2)}`
        )}
      </button>

      <div className="text-center">
        <p className="text-sm text-gray-500">
          Secure payment powered by Stripe
        </p>
      </div>
    </div>
  );
};

export default StripePaymentForm;
