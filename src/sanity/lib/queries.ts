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
