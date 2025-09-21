import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

export async function POST(request: NextRequest) {
  try {
    const { code, cartItems } = await request.json();

    if (!code) {
      return NextResponse.json(
        { valid: false, message: 'Discount code is required' },
        { status: 400 }
      );
    }

    // Query Sanity for the discount code
    const discountCodes = await client.fetch(`
      *[_type == "discountCode" && code == $code && isActive == true][0] {
        _id,
        code,
        title,
        discountType,
        discountValue,
        minimumOrderAmount,
        maximumDiscountAmount,
        usageLimit,
        usageCount,
        userUsageLimit,
        validFrom,
        validUntil,
        isActive,
        applicableProducts,
        affiliateInfo,
        landingPageInfo,
        termsAndConditions
      }
    `, { code: code.toUpperCase() });

    if (!discountCodes) {
      return NextResponse.json(
        { valid: false, message: 'Invalid discount code' },
        { status: 404 }
      );
    }

    const discountCode = discountCodes;

    // Check if discount code is within valid date range
    const now = new Date();
    const validFrom = new Date(discountCode.validFrom);
    const validUntil = new Date(discountCode.validUntil);

    if (now < validFrom || now > validUntil) {
      return NextResponse.json(
        { valid: false, message: 'Discount code has expired' },
        { status: 400 }
      );
    }

    // Check usage limits
    if (discountCode.usageLimit && discountCode.usageCount >= discountCode.usageLimit) {
      return NextResponse.json(
        { valid: false, message: 'Discount code usage limit reached' },
        { status: 400 }
      );
    }

    // Calculate cart subtotal
    const cartSubtotal = cartItems.reduce((total: number, item: any) => {
      return total + (item.discountedPrice || item.price) * item.quantity;
    }, 0);

    // Check minimum order amount
    if (discountCode.minimumOrderAmount && cartSubtotal < discountCode.minimumOrderAmount) {
      return NextResponse.json(
        { 
          valid: false, 
          message: `Minimum order amount of $${discountCode.minimumOrderAmount} required` 
        },
        { status: 400 }
      );
    }

    // Check if discount applies to cart items
    const applicableToCart = checkDiscountApplicability(discountCode, cartItems);
    if (!applicableToCart) {
      return NextResponse.json(
        { valid: false, message: 'Discount code does not apply to items in your cart' },
        { status: 400 }
      );
    }

    // Calculate discount amount
    let discountAmount = 0;

    if (discountCode.discountType === 'percentage') {
      discountAmount = (cartSubtotal * discountCode.discountValue) / 100;
      
      // Apply maximum discount limit if set
      if (discountCode.maximumDiscountAmount && discountAmount > discountCode.maximumDiscountAmount) {
        discountAmount = discountCode.maximumDiscountAmount;
      }
    } else if (discountCode.discountType === 'fixed') {
      discountAmount = discountCode.discountValue;
    } else if (discountCode.discountType === 'free_shipping') {
      // For free shipping, you might want to handle this differently
      // This is just a placeholder - you'd implement shipping logic separately
      discountAmount = 0;
    }

    // Ensure discount doesn't exceed cart total
    discountAmount = Math.min(discountAmount, cartSubtotal);

    return NextResponse.json({
      valid: true,
      discountCode,
      discountAmount,
      message: `Discount code "${code}" applied successfully!`
    });

  } catch (error) {
    console.error('Error validating discount code:', error);
    return NextResponse.json(
      { valid: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

function checkDiscountApplicability(discountCode: any, cartItems: any[]): boolean {
  const { applicableProducts } = discountCode;

  if (applicableProducts.type === 'all') {
    return true;
  }

  if (applicableProducts.type === 'products') {
    const applicableProductIds = applicableProducts.products || [];
    return cartItems.some(item => applicableProductIds.includes(item.id));
  }

  if (applicableProducts.type === 'categories') {
    const applicableCategoryIds = applicableProducts.categories || [];
    return cartItems.some(item => 
      item.category && applicableCategoryIds.includes(item.category._id)
    );
  }

  if (applicableProducts.type === 'brands') {
    const applicableBrandIds = applicableProducts.brands || [];
    return cartItems.some(item => 
      item.brand && applicableBrandIds.includes(item.brand._id)
    );
  }

  return false;
}
