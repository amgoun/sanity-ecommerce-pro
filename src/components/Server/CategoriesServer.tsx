import { getProductCategories } from '@/sanity/lib/queries'
import { Category } from '@/types/category'

interface CategoriesServerProps {
  children: (categories: Category[], loading: boolean) => React.ReactNode
}

export default async function CategoriesServer({ children }: CategoriesServerProps) {
  try {
    const categories = await getProductCategories()
    return <>{children(categories, false)}</>
  } catch (error) {
    console.error('Error fetching categories:', error)
    // Return empty array on error
    return <>{children([], false)}</>
  }
}
