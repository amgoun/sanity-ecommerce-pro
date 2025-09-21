'use client';

import { useState } from 'react';
import { useCartStore } from '@/stores/cartStore';

interface DiscountCodeInputProps {
  className?: string;
}

export default function DiscountCodeInput({ className = '' }: DiscountCodeInputProps) {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  const { 
    appliedDiscountCode, 
    discountAmount, 
    applyDiscountCode, 
    removeDiscountCode,
    getSubtotalPrice,
    getFinalTotal 
  } = useCartStore();

  const handleApplyCode = async () => {
    if (!code.trim()) {
      setMessage('Please enter a discount code');
      setMessageType('error');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const result = await applyDiscountCode(code.trim());
      
      if (result.success) {
        setMessage(result.message);
        setMessageType('success');
        setCode('');
      } else {
        setMessage(result.message);
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Error applying discount code');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveCode = () => {
    removeDiscountCode();
    setMessage('');
    setMessageType('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleApplyCode();
    }
  };

  const subtotal = getSubtotalPrice();
  const finalTotal = getFinalTotal();

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Have any discount code?
        </h3>
        
        {!appliedDiscountCode ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyPress={handleKeyPress}
              placeholder="Enter coupon code"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              onClick={handleApplyCode}
              disabled={isLoading || !code.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Applying...' : 'Apply Code'}
            </button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-md p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-800 font-medium">
                  Discount Applied: {appliedDiscountCode.code}
                </p>
                <p className="text-green-600 text-sm">
                  {appliedDiscountCode.discountType === 'percentage' 
                    ? `${appliedDiscountCode.discountValue}% off`
                    : appliedDiscountCode.discountType === 'fixed'
                    ? `$${appliedDiscountCode.discountValue} off`
                    : 'Free Shipping'
                  }
                </p>
              </div>
              <button
                onClick={handleRemoveCode}
                className="text-green-600 hover:text-green-800 text-sm underline"
              >
                Remove
              </button>
            </div>
          </div>
        )}

        {message && (
          <div className={`mt-2 p-2 rounded-md text-sm ${
            messageType === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message}
          </div>
        )}
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Summary</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          
          {appliedDiscountCode && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Discount ({appliedDiscountCode.code}):</span>
              <span className="font-medium text-green-600">-${discountAmount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="border-t border-gray-200 pt-2">
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Total:</span>
              <span className="font-bold text-lg">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Affiliate/Landing Page Info */}
      {appliedDiscountCode && (
        <div className="text-xs text-gray-500 space-y-1">
          {appliedDiscountCode.affiliateInfo?.isAffiliateCode && (
            <p>Affiliate Partner: {appliedDiscountCode.affiliateInfo.affiliateName}</p>
          )}
          {appliedDiscountCode.landingPageInfo?.isLandingPageCode && (
            <p>Campaign: {appliedDiscountCode.landingPageInfo.campaignName}</p>
          )}
          {appliedDiscountCode.termsAndConditions && (
            <p>Terms: {appliedDiscountCode.termsAndConditions}</p>
          )}
        </div>
      )}
    </div>
  );
}
