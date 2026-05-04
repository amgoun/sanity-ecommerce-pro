import { NextRequest, NextResponse } from 'next/server'
import { getProducts, getFeaturedProducts } from '@/sanity/lib/queries'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit')
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')

    let products

    if (featured === 'true') {
      const limitNum = limit ? parseInt(limit) : 8
      products = await getFeaturedProducts(limitNum)
    } else {
      const limitNum = limit ? parseInt(limit) : undefined
      products = await getProducts(limitNum, category || undefined)
    }
    
    return NextResponse.json({
      success: true,
      data: products
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products'
      },
      { status: 500 }
    )
  }
}
