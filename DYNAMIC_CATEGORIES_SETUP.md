# Dynamic Categories Setup

This document explains how the dynamic category system works and how to set it up.

## Overview

The e-commerce template now supports dynamic categories fetched from Sanity CMS instead of static data. Categories can be managed through the Sanity Studio interface.

## What's Been Updated

### 1. Sanity Schema
- **Product Category Schema** (`productCategoryType`): Already exists in `src/sanity/schemaTypes/productCategoryType.ts`
- Fields include: title, slug, description, image, parentCategory, isActive, sortOrder

### 2. API Integration
- **Query Functions**: `src/sanity/lib/queries.ts` - Functions to fetch categories from Sanity
- **API Route**: `src/app/api/categories/route.ts` - REST endpoint to serve categories
- **Image Optimization**: Uses Sanity's image CDN for optimized category images

### 3. Frontend Components Updated
- **Categories Slider**: `src/components/Home/Categories/index.tsx` - Now fetches dynamic data
- **Header Dropdown**: `src/components/Header/index.tsx` - Category dropdown uses dynamic data
- **Shop Sidebar**: `src/components/ShopWithSidebar/index.tsx` - Category filter uses dynamic data

### 4. Type Definitions
- **Category Type**: `src/types/category.ts` - Updated to match Sanity schema structure

## How to Use

### 1. Access Sanity Studio
1. Run `npm run dev`
2. Navigate to `http://localhost:3000/studio`
3. Go to "Ecommerce" → "Product Categories"

### 2. Create Categories
1. Click "Create" to add a new category
2. Fill in the required fields:
   - **Title**: Category name (e.g., "Electronics", "Clothing")
   - **Slug**: URL-friendly version (auto-generated from title)
   - **Description**: Optional category description
   - **Image**: Upload a category image
   - **Sort Order**: Number to control display order (lower = first)
   - **Active**: Toggle to show/hide category

### 3. View Dynamic Categories
- **Homepage**: Categories will appear in the "Browse by Category" slider
- **Header**: Categories will appear in the search dropdown
- **Shop Page**: Categories will appear in the sidebar filter

## Fallback System

If the API fails or no categories are found, the system automatically falls back to the original static data to ensure the UI remains functional.

## Image Handling

Category images are automatically optimized using Sanity's image CDN:
- Homepage slider: 200x200px
- Category details: 400x400px
- Automatic format optimization (WebP, AVIF when supported)

## API Endpoints

- `GET /api/categories` - Returns all active categories
- Response format:
```json
{
  "success": true,
  "data": [
    {
      "_id": "category-id",
      "title": "Category Name",
      "slug": { "current": "category-slug" },
      "image": "https://cdn.sanity.io/...",
      "imageAlt": "Category description",
      "isActive": true,
      "sortOrder": 0
    }
  ]
}
```

## Troubleshooting

1. **Categories not showing**: Check if categories are marked as "Active" in Sanity Studio
2. **Images not loading**: Verify image uploads in Sanity Studio and check network requests
3. **API errors**: Check browser console and server logs for error messages

## Next Steps

1. Add categories in Sanity Studio
2. Test the dynamic functionality
3. Customize category images and descriptions
4. Set up proper sort orders for desired display sequence
