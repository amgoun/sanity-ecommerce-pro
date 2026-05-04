import { getProductCategories } from '@/sanity/lib/queries'
import Categories from '../Home/Categories'

export default async function CategoriesServerWrapper() {
  try {
    const categories = await getProductCategories()
    return <Categories categories={categories} />
  } catch (error) {
    console.error('Error fetching categories for homepage:', error)
    // Return categories component with empty array on error
    return <Categories categories={[]} />
  }
}
