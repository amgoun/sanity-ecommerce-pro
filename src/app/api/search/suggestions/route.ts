import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = parseInt(searchParams.get('limit') || '5');

    if (!query || query.length < 2) {
      return NextResponse.json({
        success: true,
        data: {
          products: [],
          categories: [],
          brands: []
        }
      });
    }

    console.log('Search suggestions request:', { query, limit });

    // Search for product suggestions
    const productSuggestions = await client.fetch(`
      *[_type == "product" && (title match $query + "*" || description match $query + "*")] 
      | order(salesCount desc, averageRating desc) [0...${limit}] {
        _id,
        title,
        slug,
        price,
        discountedPrice,
        "category": category->title,
        "image": images.thumbnails[0]
      }
    `, { query });

    // Search for category suggestions
    const categorySuggestions = await client.fetch(`
      *[_type == "productCategory" && title match $query + "*" && isActive == true] 
      | order(sortOrder asc) [0...3] {
        _id,
        title,
        slug,
        image
      }
    `, { query });

    // Search for brand suggestions
    const brandSuggestions = await client.fetch(`
      *[_type == "brand" && name match $query + "*" && isActive == true] 
      | order(sortOrder asc) [0...3] {
        _id,
        name,
        slug,
        logo
      }
    `, { query });

    return NextResponse.json({
      success: true,
      data: {
        products: productSuggestions,
        categories: categorySuggestions,
        brands: brandSuggestions
      }
    });

  } catch (error) {
    console.error('Search suggestions API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to get search suggestions',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
