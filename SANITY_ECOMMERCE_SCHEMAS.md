# Sanity Ecommerce Schemas Documentation

This document outlines the comprehensive Sanity schemas created for your Next.js ecommerce application. The schemas are designed to match your existing frontend data structures while providing a robust backend for content management.

## Schema Overview

### Blog Schemas (Preserved)
- **Post** - Blog posts with rich content
- **Author** - Blog post authors
- **Category** - Blog categories
- **BlockContent** - Rich text content blocks

### Ecommerce Schemas (New)

#### 1. Product Schema (`productType`)
**Purpose**: Core product information matching your frontend `Product` type

**Key Fields**:
- `title` - Product name
- `slug` - URL-friendly identifier
- `price` - Regular price
- `discountedPrice` - Sale price
- `sku` - Stock keeping unit
- `stock` - Inventory quantity
- `category` - Reference to product category
- `brand` - Reference to brand
- `images` - Object with thumbnails and previews arrays
- `features` - Gender, sizes, colors
- `specifications` - Technical specifications
- `reviews` - Array of review references
- `averageRating` - Calculated average rating
- `totalReviews` - Total review count
- `isFeatured` - Featured product flag
- `isOnSale` - Sale status flag
- `tags` - Product tags for filtering

**Matching Frontend**: Directly matches your `Product` type in `src/types/product.ts`

#### 2. Product Category Schema (`productCategoryType`)
**Purpose**: Product categorization system

**Key Fields**:
- `title` - Category name
- `slug` - URL-friendly identifier
- `description` - Category description
- `image` - Category image
- `parentCategory` - Reference for subcategories
- `isActive` - Active status
- `sortOrder` - Display order

**Matching Frontend**: Matches your category data in `src/components/Home/Categories/categoryData.ts`

#### 3. Brand Schema (`brandType`)
**Purpose**: Brand management for products

**Key Fields**:
- `name` - Brand name
- `slug` - URL-friendly identifier
- `description` - Brand description
- `logo` - Brand logo image
- `website` - Brand website URL
- `isActive` - Active status
- `sortOrder` - Display order

#### 4. Review Schema (`reviewType`)
**Purpose**: Product reviews and ratings

**Key Fields**:
- `product` - Reference to product
- `customerName` - Reviewer name
- `customerEmail` - Reviewer email
- `rating` - 1-5 star rating
- `title` - Review title
- `comment` - Review text
- `isVerified` - Verified purchase flag
- `isApproved` - Approval status
- `helpfulVotes` - Helpful vote count
- `createdAt` - Review date

**Matching Frontend**: Supports your review system in product displays

#### 5. Order Schema (`orderType`)
**Purpose**: Complete order management

**Key Fields**:
- `orderNumber` - Unique order identifier
- `customer` - Customer information object
- `items` - Array of order items with product references
- `shippingAddress` - Shipping address object
- `billingAddress` - Billing address object
- `pricing` - Order pricing breakdown
- `status` - Order status (pending, processing, shipped, etc.)
- `paymentStatus` - Payment status
- `paymentMethod` - Payment method used
- `shippingMethod` - Shipping method
- `trackingNumber` - Shipping tracking
- `notes` - Order notes
- `createdAt` - Order date
- `updatedAt` - Last update date

**Matching Frontend**: Supports your cart and checkout functionality

#### 6. Customer Schema (`customerType`)
**Purpose**: Customer relationship management

**Key Fields**:
- `name` - Customer full name
- `email` - Customer email
- `phone` - Phone number
- `dateOfBirth` - Date of birth
- `gender` - Gender preference
- `addresses` - Array of customer addresses
- `preferences` - Communication preferences
- `loyaltyPoints` - Loyalty program points
- `totalOrders` - Total order count
- `totalSpent` - Total amount spent
- `lastOrderDate` - Last order date
- `isActive` - Account status
- `notes` - Internal notes
- `createdAt` - Registration date

## Integration with Frontend

### Data Flow
1. **Products**: Sanity products → Frontend product displays
2. **Categories**: Sanity categories → Navigation and filtering
3. **Reviews**: Sanity reviews → Product review sections
4. **Orders**: Frontend cart → Sanity order creation
5. **Customers**: Frontend registration → Sanity customer records

### API Integration
The schemas are designed to work with:
- Next.js API routes
- Sanity client queries
- Real-time subscriptions
- Image optimization with Sanity's image CDN

### Frontend Compatibility
All schemas are designed to match your existing:
- TypeScript types (`src/types/`)
- Component data structures
- State management (Zustand stores)
- Image handling patterns

## Usage Examples

### Querying Products
```javascript
// Get all products with categories and brands
const products = await client.fetch(`
  *[_type == "product"] {
    _id,
    title,
    slug,
    price,
    discountedPrice,
    "category": category->title,
    "brand": brand->name,
    "images": images.thumbnails[0].asset->url,
    averageRating,
    totalReviews
  }
`)
```

### Creating Orders
```javascript
// Create order from cart data
const order = await client.create({
  _type: 'order',
  orderNumber: generateOrderNumber(),
  customer: {
    name: customerData.name,
    email: customerData.email,
    phone: customerData.phone
  },
  items: cartItems.map(item => ({
    product: { _ref: item.id },
    quantity: item.quantity,
    price: item.price,
    total: item.quantity * item.price
  })),
  pricing: {
    subtotal: cartTotal,
    shipping: shippingCost,
    tax: taxAmount,
    total: finalTotal
  },
  status: 'pending',
  paymentStatus: 'pending'
})
```

## Next Steps

1. **Deploy Sanity Studio**: Run `npm run dev` and visit `/studio`
2. **Create Initial Data**: Add categories, brands, and sample products
3. **Update Frontend**: Modify components to fetch from Sanity instead of static data
4. **Implement API Routes**: Create Next.js API routes for data operations
5. **Add Real-time Features**: Implement live updates for inventory and orders

## Schema Relationships

```
Product
├── Category (productCategory)
├── Brand
├── Reviews[]
└── Orders[] (via order items)

Order
├── Customer
├── Product Items[]
├── Shipping Address
└── Billing Address

Review
├── Product
└── Customer (via email/name)

Customer
├── Addresses[]
├── Orders[]
└── Reviews[]
```

This schema structure provides a solid foundation for your ecommerce application while maintaining the flexibility to extend and modify as your business grows.
