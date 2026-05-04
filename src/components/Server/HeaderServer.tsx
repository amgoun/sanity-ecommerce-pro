import { getProductCategories } from '@/sanity/lib/queries'
import Header from '../Header'

export default async function HeaderServer() {
  try {
    const categories = await getProductCategories()
    return <Header categories={categories} />
  } catch (error) {
    console.error('Error fetching categories for header:', error)
    // Return header with empty categories on error
    return <Header categories={[]} />
  }
}
