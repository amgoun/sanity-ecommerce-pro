# 🏪 E-Commerce Business Logic Guide

## 📋 Overview

This guide explains how to manage **New Arrivals** and **Best Sellers** in your e-commerce platform using professional business logic.

## 🆕 New Arrivals Management

### **Automatic Logic (Recommended)**
- **Time-based**: Products added in the last 30 days are automatically considered "new"
- **No manual work**: Just add products normally - they'll appear in New Arrivals automatically
- **Dynamic**: Always shows the most recently added products

### **Manual Override**
- **Manual Flag**: Check `isNewArrival` in Sanity to manually promote any product
- **Priority Control**: Use `promotionPriority` (0-100) to control display order
- **Higher Priority**: Products with higher priority appear first

### **Business Rules**
```typescript
// Automatic: Products published in last 30 days
publishedAt >= (currentDate - 30 days)

// Manual Override: Explicitly marked as new arrival
isNewArrival == true

// Ordering Priority:
1. Manual isNewArrival (true first)
2. promotionPriority (higher first)  
3. publishedAt (newer first)
```

## 🏆 Best Sellers Management

### **Automatic Logic (Recommended)**
- **Sales Tracking**: Products with `salesCount > 0` are automatically considered best sellers
- **Real Data**: Based on actual customer purchases
- **Dynamic**: Updates automatically as sales happen

### **Manual Override**
- **Manual Flag**: Check `isBestSeller` in Sanity to manually promote any product
- **Priority Control**: Use `promotionPriority` (0-100) to control display order
- **Marketing Control**: Promote specific products for campaigns

### **Business Rules**
```typescript
// Automatic: Products with actual sales
salesCount > 0

// Manual Override: Explicitly marked as best seller
isBestSeller == true

// Ordering Priority:
1. Manual isBestSeller (true first)
2. promotionPriority (higher first)
3. salesCount (higher first)
4. averageRating (higher first)
```

## 🛠️ Implementation in Sanity CMS

### **Product Schema Fields**
```typescript
// Business Logic Fields
salesCount: number          // Auto-updated from orders
isBestSeller: boolean       // Manual override
isNewArrival: boolean       // Manual override  
promotionPriority: number   // 0-100, higher = first
publishedAt: datetime       // Auto-set when published
```

### **How to Use in Sanity Studio**

1. **For New Arrivals**:
   - ✅ **Automatic**: Just publish products - they'll appear automatically
   - 🎯 **Manual**: Check "Manual New Arrival" for special promotion
   - 📊 **Priority**: Set "Promotion Priority" (0-100) for display order

2. **For Best Sellers**:
   - 📈 **Automatic**: Products with sales will appear automatically
   - 🎯 **Manual**: Check "Manual Best Seller" for marketing campaigns
   - 📊 **Priority**: Set "Promotion Priority" (0-100) for display order

## 🔄 Sales Tracking Integration

### **Order Processing**
When a customer completes an order, update the `salesCount`:

```typescript
// Example: Update sales count after order
const updateProductSales = async (productId: string, quantity: number) => {
  await client
    .patch(productId)
    .inc({ salesCount: quantity })
    .commit()
}
```

### **Analytics Integration**
- Track which products are actually selling
- Identify trending products automatically
- Make data-driven decisions about promotions

## 📊 Business Benefits

### **For Store Owners**
- ✅ **No Manual Work**: New products appear automatically
- 📈 **Real Data**: Best sellers based on actual sales
- 🎯 **Marketing Control**: Manual overrides for campaigns
- 📊 **Analytics**: Track what's actually selling

### **For Customers**
- 🆕 **Fresh Content**: Always see the newest products
- 🏆 **Popular Items**: See what others are buying
- 🎯 **Curated**: Manual promotions highlight special items

## 🚀 Advanced Features

### **Time-based Promotions**
```typescript
// Example: Holiday promotions
const getHolidayBestSellers = async () => {
  const lastMonth = new Date()
  lastMonth.setMonth(lastMonth.getMonth() - 1)
  
  return await client.fetch(`
    *[_type == "product" && 
      publishedAt >= "${lastMonth.toISOString()}" &&
      (isBestSeller == true || salesCount > 10)
    ] | order(salesCount desc)
  `)
}
```

### **Category-specific Promotions**
```typescript
// Example: Electronics best sellers
const getElectronicsBestSellers = async () => {
  return await client.fetch(`
    *[_type == "product" && 
      category->title == "Electronics" &&
      (isBestSeller == true || salesCount > 0)
    ] | order(salesCount desc)
  `)
}
```

## 📝 Best Practices

### **New Arrivals**
1. **Keep it Fresh**: 30-day window keeps content current
2. **Manual Override**: Use for special launches or seasonal items
3. **Priority System**: Control which new items get prime placement

### **Best Sellers**
1. **Real Data**: Let actual sales drive the list
2. **Marketing Control**: Use manual flags for campaigns
3. **Analytics**: Monitor which products are trending

### **General**
1. **Consistent Updates**: Update sales counts with every order
2. **Priority Management**: Use 0-100 scale for fine control
3. **Fallback Data**: Always have static data as backup

## 🔧 Technical Implementation

The system uses:
- **Server Components**: Fetch data on the server for better performance
- **Sanity Queries**: Complex queries with multiple ordering criteria
- **Type Safety**: Full TypeScript support for all business logic
- **Fallback System**: Static data when dynamic data isn't available

This approach gives you the flexibility of a professional e-commerce platform while maintaining the simplicity of automatic management! 🎉
