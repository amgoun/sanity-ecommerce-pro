import { client } from './client'
import { urlFor } from './image'

export const getProductCategories = async () => {
  const query = `
    *[_type == "productCategory" && isActive == true] | order(sortOrder asc, title asc) {
      _id,
      title,
      slug,
      description,
      image,
      parentCategory,
      isActive,
      sortOrder
    }
  `
  
  const categories = await client.fetch(query)
  
  // Transform image URLs using Sanity's image builder
  return categories.map((category: any) => ({
    ...category,
    image: category.image ? urlFor(category.image).width(200).height(200).url() : null,
    imageAlt: category.image?.alt || category.title
  }))
}

export const getProductCategoryBySlug = async (slug: string) => {
  const query = `
    *[_type == "productCategory" && slug.current == $slug && isActive == true][0] {
      _id,
      title,
      slug,
      description,
      image,
      parentCategory,
      isActive,
      sortOrder
    }
  `
  
  const category = await client.fetch(query, { slug })
  
  if (category) {
    return {
      ...category,
      image: category.image ? urlFor(category.image).width(400).height(400).url() : null,
      imageAlt: category.image?.alt || category.title
    }
  }
  
  return null
}

export const getProducts = async (limit?: number, category?: string) => {
  let query = `
    *[_type == "product"] | order(publishedAt desc) {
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
      publishedAt
    }
  `
  
  if (limit) {
    query += `[0...${limit}]`
  }
  
  const products = await client.fetch(query)
  
  // Transform image URLs using Sanity's image builder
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

export const getProductBySlug = async (slug: string) => {
  const query = `
    *[_type == "product" && slug.current == $slug][0] {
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
      publishedAt
    }
  `
  
  const product = await client.fetch(query, { slug })
  
  if (product) {
    return {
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
            return urlFor(img).width(600).height(600).url()
          } catch (error) {
            console.warn('Failed to process preview image:', img, error)
            return null
          }
        }).filter(Boolean) || []
      }
    }
  }
  
  return null
}

export type ProductReview = {
  _id: string
  customerName: string
  rating: number
  title?: string
  comment?: string
  isVerified: boolean
  createdAt: string
}

export const getProductBySlugFull = async (slug: string) => {
  const productQuery = `
    *[_type == "product" && slug.current == $slug][0] {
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
      features,
      specifications,
      publishedAt
    }
  `
  const product = await client.fetch(productQuery, { slug })
  if (!product) return null

  const reviewsQuery = `
    *[_type == "review" && product._ref == $productId && isApproved == true] | order(createdAt desc) {
      _id,
      customerName,
      rating,
      title,
      comment,
      isVerified,
      createdAt
    }
  `
  const reviews: ProductReview[] = await client.fetch(reviewsQuery, { productId: product._id })

  const similarQuery = `
    *[_type == "product" && category->title == $category && slug.current != $slug] | order(publishedAt desc) [0...4] {
      _id,
      title,
      slug,
      price,
      discountedPrice,
      images,
      averageRating,
      totalReviews,
      isOnSale
    }
  `
  const similarRaw = await client.fetch(similarQuery, {
    category: product.category,
    slug,
  })

  const mapImgs = (p: any, thumbW: number, prevW: number) => ({
    ...p,
    imgs: {
      thumbnails: p.images?.thumbnails?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try { return urlFor(img).width(thumbW).height(thumbW).url() } catch { return null }
      }).filter(Boolean) || [],
      previews: p.images?.previews?.filter((img: any) => img?.asset?._ref || img?.asset?.url).map((img: any) => {
        try { return urlFor(img).width(prevW).height(prevW).url() } catch { return null }
      }).filter(Boolean) || [],
    },
  })

  return {
    ...mapImgs(product, 120, 600),
    reviews,
    similar: similarRaw.map((p: any) => mapImgs(p, 200, 400)),
  }
}

export const getFeaturedProducts = async (limit: number = 8) => {
  const query = `
    *[_type == "product" && isFeatured == true] | order(publishedAt desc) [0...${limit}] {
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
      publishedAt
    }
  `
  
  const products = await client.fetch(query)
  
  // Transform image URLs using Sanity's image builder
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
