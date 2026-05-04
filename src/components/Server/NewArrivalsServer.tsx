import { getNewArrivals } from '@/sanity/lib/businessQueries'
import { Product } from '@/types/product'

interface NewArrivalsServerProps {
  limit?: number
  children: (products: Product[], loading: boolean) => React.ReactNode
}

export default async function NewArrivalsServer({
  limit = 8,
  children
}: NewArrivalsServerProps) {
  try {
    const products = await getNewArrivals(limit)
    return <>{children(products, false)}</>
  } catch (error) {
    console.error('Error fetching new arrivals:', error)
    return <>{children([], false)}</>
  }
}
