import { getProducts, getFeaturedProducts } from '@/sanity/lib/queries'
import { Product } from '@/types/product'

interface ProductsServerProps {
  limit?: number
  category?: string
  featured?: boolean
  children: (products: Product[], loading: boolean) => React.ReactNode
}

export default async function ProductsServer({ 
  limit, 
  category, 
  featured = false, 
  children 
}: ProductsServerProps) {
  try {
    let products: Product[]
    
    if (featured) {
      products = await getFeaturedProducts(limit || 8)
    } else {
      products = await getProducts(limit, category)
    }
    
    return <>{children(products, false)}</>
  } catch (error) {
    console.error('Error fetching products:', error)
    // Return empty array on error
    return <>{children([], false)}</>
  }
}
