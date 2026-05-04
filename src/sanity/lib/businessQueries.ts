import { client } from './client'
import { urlFor } from './image'

// Business Logic Queries for New Arrivals and Best Sellers

export const getNewArrivals = async (limit?: number) => {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  
  let query = `
    *[_type == "product" && (
      (isNewArrival == true) || 
      (publishedAt >= "${thirtyDaysAgo.toISOString()}")
    )] | order(
      isNewArrival desc,
      promotionPriority desc,
      publishedAt desc
    ) {
      _id,
      title,
      slug,
      description,
      price,
      discountedPrice,
      sku,
      stock,
      "category": category->title,
      "categorySlug": category->slug.current,
      "brand": brand->name,
      images,
      averageRating,
      totalReviews,
      isFeatured,
      isOnSale,
      tags,
      publishedAt,
      salesCount,
      isBestSeller,
      isNewArrival,
      promotionPriority
    }
  `
  if (limit) {
    query += `[0...${limit}]`
  }
  const products = await client.fetch(query)
  return products.map((product: any) => ({
    ...product,
    imgs: {
      thumbnails: product.images?.thumbnails?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try {
          return urlFor(img).width(200).height(200).url()
        } catch (error) {
          console.warn('Failed to process thumbnail image:', img, error)
          return null
        }
      }).filter(Boolean) || [],
      previews: product.images?.previews?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try {
          return urlFor(img).width(400).height(400).url()
        } catch (error) {
          console.warn('Failed to process preview image:', img, error)
          return null
        }
      }).filter(Boolean) || []
    }
  }))
}

export const getBestSellers = async (limit?: number) => {
  let query = `
    *[_type == "product" && (
      (isBestSeller == true) || 
      (salesCount > 0)
    )] | order(
      isBestSeller desc,
      promotionPriority desc,
      salesCount desc,
      averageRating desc
    ) {
      _id,
      title,
      slug,
      description,
      price,
      discountedPrice,
      sku,
      stock,
      "category": category->title,
      "categorySlug": category->slug.current,
      "brand": brand->name,
      images,
      averageRating,
      totalReviews,
      isFeatured,
      isOnSale,
      tags,
      publishedAt,
      salesCount,
      isBestSeller,
      isNewArrival,
      promotionPriority
    }
  `
  if (limit) {
    query += `[0...${limit}]`
  }
  const products = await client.fetch(query)
  return products.map((product: any) => ({
    ...product,
    imgs: {
      thumbnails: product.images?.thumbnails?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try {
          return urlFor(img).width(200).height(200).url()
        } catch (error) {
          console.warn('Failed to process thumbnail image:', img, error)
          return null
        }
      }).filter(Boolean) || [],
      previews: product.images?.previews?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try {
          return urlFor(img).width(400).height(400).url()
        } catch (error) {
          console.warn('Failed to process preview image:', img, error)
          return null
        }
      }).filter(Boolean) || []
    }
  }))
}
