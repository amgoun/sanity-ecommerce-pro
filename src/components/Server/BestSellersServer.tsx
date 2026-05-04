import { getBestSellers } from '@/sanity/lib/businessQueries'
import { Product } from '@/types/product'

interface BestSellersServerProps {
  limit?: number
  children: (products: Product[], loading: boolean) => React.ReactNode
}

export default async function BestSellersServer({
  limit = 6,
  children
}: BestSellersServerProps) {
  try {
    const products = await getBestSellers(limit)
    return <>{children(products, false)}</>
  } catch (error) {
    console.error('Error fetching best sellers:', error)
    // Return empty array instead of fallback to static data
    return <>{children([], false)}</>
  }
}
