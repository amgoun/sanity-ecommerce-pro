import { client } from './client'
import { urlFor } from './image'

export const getTestimonials = async (limit?: number) => {
  let query = `
    *[_type == "testimonial" && isActive == true] | order(
      isFeatured desc,
      sortOrder asc,
      createdAt desc
    ) {
      _id,
      authorName,
      authorRole,
      authorImage,
      review,
      rating,
      company,
      isFeatured,
      createdAt
    }
  `
  
  if (limit) {
    query += `[0...${limit}]`
  }
  
  const testimonials = await client.fetch(query)
  
  // Transform image URLs using Sanity's image builder
  return testimonials.map((testimonial: any) => ({
    ...testimonial,
    authorImg: testimonial.authorImage ? urlFor(testimonial.authorImage).width(100).height(100).url() : '/images/users/default-user.jpg'
  }))
}

export const getFeaturedTestimonials = async (limit: number = 6) => {
  const query = `
    *[_type == "testimonial" && isActive == true && isFeatured == true] | order(
      sortOrder asc,
      createdAt desc
    ) {
      _id,
      authorName,
      authorRole,
      authorImage,
      review,
      rating,
      company,
      isFeatured,
      createdAt
    }[0...${limit}]
  `
  
  const testimonials = await client.fetch(query)
  
  return testimonials.map((testimonial: any) => ({
    ...testimonial,
    authorImg: testimonial.authorImage ? urlFor(testimonial.authorImage).width(100).height(100).url() : '/images/users/default-user.jpg'
  }))
}

export const getTestimonialById = async (id: string) => {
  const query = `
    *[_type == "testimonial" && _id == $id][0] {
      _id,
      authorName,
      authorRole,
      authorImage,
      review,
      rating,
      company,
      isFeatured,
      isActive,
      sortOrder,
      createdAt
    }
  `
  
  const testimonial = await client.fetch(query, { id })
  
  if (testimonial) {
    return {
      ...testimonial,
      authorImg: testimonial.authorImage ? urlFor(testimonial.authorImage).width(100).height(100).url() : '/images/users/default-user.jpg'
    }
  }
  
  return null
}
