# Discount Code System Documentation

## Overview

This discount code system allows admins to create and manage discount codes for affiliates and landing pages. The system includes:

- **Sanity Schema**: Complete discount code management in Sanity Studio
- **Cart Integration**: Seamless integration with the shopping cart
- **API Validation**: Server-side validation of discount codes
- **React Components**: Ready-to-use UI components

## Features

### Discount Code Types
- **Percentage**: e.g., 20% off
- **Fixed Amount**: e.g., $10 off
- **Free Shipping**: Free shipping on orders

### Advanced Features
- **Usage Limits**: Global and per-user usage limits
- **Date Ranges**: Start and end dates for campaigns
- **Minimum Order Amounts**: Require minimum cart value
- **Product Targeting**: Apply to specific products, categories, or brands
- **Affiliate Tracking**: Track affiliate partner codes
- **Landing Page Integration**: Link codes to specific campaigns

## Sanity Studio Usage

### Creating a Discount Code

1. **Go to Sanity Studio** → Discount Code
2. **Fill in the basic information**:
   - Code: `SAVE20` (will be auto-uppercased)
   - Title: `Black Friday Sale`
   - Description: `20% off all items`

3. **Set discount details**:
   - Discount Type: `Percentage`
   - Discount Value: `20`
   - Minimum Order Amount: `50` (optional)

4. **Configure usage limits**:
   - Usage Limit: `1000` (total uses)
   - Per User Usage Limit: `1` (per customer)

5. **Set validity period**:
   - Valid From: `2024-11-01`
   - Valid Until: `2024-11-30`

6. **Target specific products** (optional):
   - Application Type: `Categories`
   - Categories: Select specific categories

7. **Add affiliate information** (if applicable):
   - Mark as Affiliate Code: `true`
   - Affiliate Name: `TechReview Blog`
   - Tracking ID: `TECHREVIEW2024`

8. **Add landing page info** (if applicable):
   - Mark as Landing Page Code: `true`
   - Landing Page URL: `https://yoursite.com/black-friday`
   - Campaign Name: `Black Friday 2024`

### Example Discount Codes

#### Affiliate Partner Code
```
Code: AFFILIATE10
Title: Partner Discount
Type: Percentage (10%)
Minimum Order: $25
Usage Limit: 500
Affiliate: TechReview Blog
```

#### Landing Page Campaign
```
Code: WELCOME20
Title: Welcome Campaign
Type: Fixed Amount ($20)
Minimum Order: $100
Landing Page: /welcome
Campaign: New User Welcome
```

#### Product-Specific Sale
```
Code: ELECTRONICS15
Title: Electronics Sale
Type: Percentage (15%)
Application: Electronics Category
Valid: 1 week
```

## Frontend Integration

### Using the Discount Code Input Component

```tsx
import DiscountCodeInput from '@/components/Cart/DiscountCodeInput';

function CartPage() {
  return (
    <div className="cart-page">
      {/* Your cart items */}
      
      <DiscountCodeInput className="mt-6" />
      
      {/* Rest of your cart UI */}
    </div>
  );
}
```

### Manual Integration with Cart Store

```tsx
import { useCartStore } from '@/stores/cartStore';

function MyComponent() {
  const { 
    appliedDiscountCode, 
    discountAmount, 
    applyDiscountCode, 
    removeDiscountCode,
    getFinalTotal 
  } = useCartStore();

  const handleApplyCode = async () => {
    const result = await applyDiscountCode('SAVE20');
    if (result.success) {
      console.log('Discount applied:', result.discountCode);
    } else {
      console.error('Error:', result.message);
    }
  };

  return (
    <div>
      {appliedDiscountCode && (
        <div>
          <p>Applied: {appliedDiscountCode.code}</p>
          <p>Savings: ${discountAmount}</p>
          <button onClick={removeDiscountCode}>Remove</button>
        </div>
      )}
      
      <p>Total: ${getFinalTotal()}</p>
    </div>
  );
}
```

## API Endpoints

### Validate Discount Code
```
POST /api/validate-discount-code
Content-Type: application/json

{
  "code": "SAVE20",
  "cartItems": [
    {
      "id": "product-1",
      "price": 100,
      "discountedPrice": 80,
      "quantity": 2,
      "category": { "_id": "electronics" }
    }
  ]
}
```

**Response:**
```json
{
  "valid": true,
  "discountCode": { /* full discount code object */ },
  "discountAmount": 32,
  "message": "Discount code applied successfully!"
}
```

## Cart Store Methods

### Available Methods
- `applyDiscountCode(code: string)`: Apply a discount code
- `removeDiscountCode()`: Remove applied discount
- `getSubtotalPrice()`: Get cart subtotal before discount
- `getFinalTotal()`: Get final total after discount
- `appliedDiscountCode`: Currently applied discount code
- `discountAmount`: Amount of discount applied

### State Properties
```typescript
interface CartState {
  items: CartItem[];
  appliedDiscountCode: DiscountCode | null;
  discountAmount: number;
  // ... other methods
}
```

## Validation Rules

The system validates discount codes based on:

1. **Code Existence**: Code must exist in Sanity
2. **Active Status**: Code must be marked as active
3. **Date Range**: Current date must be within valid period
4. **Usage Limits**: Global and per-user limits not exceeded
5. **Minimum Order**: Cart total meets minimum requirement
6. **Product Applicability**: Code applies to items in cart

## Error Messages

Common error messages returned by the system:

- `"Invalid discount code"` - Code doesn't exist
- `"Discount code has expired"` - Outside valid date range
- `"Discount code usage limit reached"` - Global limit exceeded
- `"Minimum order amount of $X required"` - Cart below minimum
- `"Discount code does not apply to items in your cart"` - Product targeting mismatch

## Best Practices

### For Admins
1. **Use descriptive titles** for easy identification
2. **Set reasonable usage limits** to prevent abuse
3. **Test codes** before publishing campaigns
4. **Monitor usage** through Sanity Studio
5. **Use tracking IDs** for affiliate codes

### For Developers
1. **Handle errors gracefully** in UI
2. **Show loading states** during validation
3. **Persist applied codes** in cart storage
4. **Validate on server** for security
5. **Update usage counts** after successful orders

## Security Considerations

- All validation happens server-side
- Usage limits are enforced at the API level
- Discount codes are case-insensitive but stored uppercase
- Cart data is validated before applying discounts
- No sensitive information is exposed to the client

## Monitoring and Analytics

Track discount code performance through:

- **Sanity Studio**: View usage counts and limits
- **API Logs**: Monitor validation requests
- **Cart Analytics**: Track conversion rates
- **Affiliate Reports**: Monitor partner performance

## Troubleshooting

### Common Issues

1. **Code not applying**: Check if code is active and within date range
2. **Wrong discount amount**: Verify discount type and value in Sanity
3. **Usage limit errors**: Check global and per-user limits
4. **Product targeting**: Ensure cart items match targeting rules

### Debug Steps

1. Check Sanity Studio for code status
2. Verify API endpoint is working
3. Check browser console for errors
4. Validate cart data structure
5. Test with different discount codes
