"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import StripeProvider from "../Stripe/StripeProvider";
import StripePaymentForm from "../Stripe/StripePaymentForm";
import { useCartStore } from "@/stores/cartStore";

interface PaymentMethodProps {
  selectedPaymentMethod: string;
  onPaymentMethodChange: (method: string) => void;
}

const PaymentMethod = ({ selectedPaymentMethod, onPaymentMethodChange }: PaymentMethodProps) => {
  const [payment, setPayment] = useState(selectedPaymentMethod);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [paymentIntentId, setPaymentIntentId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const { getFinalTotal } = useCartStore();

  const totalAmount = getFinalTotal();

  // Sync local state with prop
  useEffect(() => {
    setPayment(selectedPaymentMethod);
  }, [selectedPaymentMethod]);

  // Create payment intent when Stripe is selected
  useEffect(() => {
    if (payment === "stripe" && totalAmount > 0) {
      createPaymentIntent();
    }
  }, [payment, totalAmount]);

  const createPaymentIntent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: totalAmount,
          currency: 'usd',
        }),
      });

      const data = await response.json();
      if (data.clientSecret && data.paymentIntentId) {
        setClientSecret(data.clientSecret);
        setPaymentIntentId(data.paymentIntentId);
      } else {
        console.error('Failed to create payment intent:', data.error);
      }
    } catch (error) {
      console.error('Error creating payment intent:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-1 rounded-[10px] mt-7.5">
      <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
        <h3 className="font-medium text-xl text-dark">Payment Method</h3>
      </div>

      <div className="p-4 sm:p-8.5">
        <div className="flex flex-col gap-3">
          {/* Stripe Payment Option */}
          <label
            htmlFor="stripe"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="radio"
                name="payment"
                id="stripe"
                className="sr-only"
                checked={payment === "stripe"}
                onChange={() => {
                  setPayment("stripe");
                  onPaymentMethodChange("stripe");
                }}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  payment === "stripe"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>

            <div
              className={`rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent hover:shadow-none ${
                payment === "stripe"
                  ? "border-transparent bg-gray-2"
                  : " border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <svg width="75" height="20" viewBox="0 0 75 20" fill="none">
                    <path d="M30.5 0H44.5L42 20H28L30.5 0Z" fill="#635BFF"/>
                    <path d="M44.5 0H58.5L56 20H42L44.5 0Z" fill="#00D4FF"/>
                    <text x="60" y="14" fontSize="12" fill="#010101" fontFamily="Arial, sans-serif">Stripe</text>
                  </svg>
                </div>

                <div className="border-l border-gray-4 pl-2.5">
                  <p>Credit/Debit Card (Stripe)</p>
                </div>
              </div>
            </div>
          </label>

          {/* Bank Transfer Option */}
          <label
            htmlFor="bank"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="radio"
                name="payment"
                id="bank"
                className="sr-only"
                checked={payment === "bank"}
                onChange={() => {
                  setPayment("bank");
                  onPaymentMethodChange("bank");
                }}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  payment === "bank"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>

            <div
              className={`rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent hover:shadow-none ${
                payment === "bank"
                  ? "border-transparent bg-gray-2"
                  : " border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <Image src="/images/checkout/bank.svg" alt="bank" width={29} height={12}/>
                </div>

                <div className="border-l border-gray-4 pl-2.5">
                  <p>Direct bank transfer</p>
                </div>
              </div>
            </div>
          </label>

          {/* Cash on Delivery Option */}
          <label
            htmlFor="cash"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="radio"
                name="payment"
                id="cash"
                className="sr-only"
                checked={payment === "cash"}
                onChange={() => {
                  setPayment("cash");
                  onPaymentMethodChange("cash");
                }}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  payment === "cash"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>

            <div
              className={`rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent hover:shadow-none min-w-[240px] ${
                payment === "cash"
                  ? "border-transparent bg-gray-2"
                  : " border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <Image src="/images/checkout/cash.svg" alt="cash" width={21} height={21} />
                </div>

                <div className="border-l border-gray-4 pl-2.5">
                  <p>Cash on delivery</p>
                </div>
              </div>
            </div>
          </label>
        </div>

        {/* Stripe Payment Form */}
        {payment === "stripe" && (
          <div className="mt-6">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-blue border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2 text-gray-600">Setting up secure payment...</span>
              </div>
            ) : clientSecret ? (
              <StripeProvider clientSecret={clientSecret}>
                <StripePaymentForm 
                  clientSecret={clientSecret} 
                  paymentIntentId={paymentIntentId}
                />
              </StripeProvider>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Unable to initialize payment. Please try again.
              </div>
            )}
          </div>
        )}

        {/* Other Payment Methods */}
        {payment !== "stripe" && (
          <div className="mt-6 p-4 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-600">
              {payment === "bank" && "You will receive bank transfer details after placing your order."}
              {payment === "cash" && "Payment will be collected upon delivery of your order."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethod;
