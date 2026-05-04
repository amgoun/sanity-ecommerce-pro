import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = parseInt(searchParams.get('limit') || '8');

    if (!query.trim() || query.length < 2) {
      return NextResponse.json({
        success: true,
        data: {
          suggestions: [],
          products: []
        }
      });
    }

    console.log('Autocomplete request:', { query, limit });

    // Get product suggestions and popular searches
    const [products, categories, brands] = await Promise.all([
      // Get matching products
      client.fetch(`
        *[_type == "product" && (
          title match $query + "*" ||
          description match $query + "*" ||
          $query in tags[]
        )] | order(salesCount desc, averageRating desc) [0...${limit}] {
          _id,
          title,
          slug,
          price,
          discountedPrice,
          "category": category->title,
          "image": images.thumbnails[0],
          averageRating,
          salesCount
        }
      `, { query: query.trim() }),

      // Get matching categories
      client.fetch(`
        *[_type == "productCategory" && title match $query + "*" && isActive == true] | order(title asc) [0...3] {
          title,
          slug,
          "productCount": count(*[_type == "product" && category._ref == ^._id])
        }
      `, { query: query.trim() }),

      // Get matching brands
      client.fetch(`
        *[_type == "brand" && name match $query + "*" && isActive == true] | order(name asc) [0...3] {
          name,
          slug,
          "productCount": count(*[_type == "product" && brand._ref == ^._id])
        }
      `, { query: query.trim() })
    ]);

    // Build suggestions array
    const suggestions = [];

    // Add category suggestions
    categories.forEach((cat: any) => {
      if (cat.productCount > 0) {
        suggestions.push({
          type: 'category',
          text: cat.title,
          value: cat.title,
          count: cat.productCount,
          icon: '📁'
        });
      }
    });

    // Add brand suggestions
    brands.forEach((brand: any) => {
      if (brand.productCount > 0) {
        suggestions.push({
          type: 'brand',
          text: brand.name,
          value: brand.name,
          count: brand.productCount,
          icon: '🏷️'
        });
      }
    });

    // Add popular search terms based on product titles
    const searchTerms = new Set<string>();
    products.forEach((product: any) => {
      const words = product.title.toLowerCase().split(' ');
      words.forEach((word: string) => {
        if (word.length > 2 && word.toLowerCase().includes(query.toLowerCase())) {
          searchTerms.add(word);
        }
      });
    });

    // Add search term suggestions
    Array.from(searchTerms).slice(0, 3).forEach(term => {
      suggestions.push({
        type: 'search',
        text: term,
        value: term,
        icon: '🔍'
      });
    });

    return NextResponse.json({
      success: true,
      data: {
        suggestions: suggestions.slice(0, 8),
        products: products.map((product: any) => ({
          ...product,
          image: product.image ? `${product.image.asset._ref}` : null
        }))
      }
    });

  } catch (error) {
    console.error('Autocomplete API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to get autocomplete suggestions',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
