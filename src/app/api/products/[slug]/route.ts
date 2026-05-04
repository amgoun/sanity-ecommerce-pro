import { NextRequest, NextResponse } from 'next/server'
import { getProductBySlug } from '@/sanity/lib/queries'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    
    if (!slug) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product slug is required'
        },
        { status: 400 }
      )
    }

    const product = await getProductBySlug(slug)
    
    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found'
        },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: product
    })
  } catch (error) {
    console.error('Error fetching product:', error)
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch product'
      },
      { status: 500 }
    )
  }
}
