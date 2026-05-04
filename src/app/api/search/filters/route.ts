import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    console.log('Fetching filter options...');

    // Get all available filter options
    const [categories, brands, priceRange, ratingStats] = await Promise.all([
      // Get active categories with product counts
      client.fetch(`
        *[_type == "productCategory" && isActive == true] | order(sortOrder asc) {
          _id,
          title,
          slug,
          "productCount": count(*[_type == "product" && references(^._id)])
        }
      `),
      
      // Get active brands with product counts
      client.fetch(`
        *[_type == "brand" && isActive == true] | order(sortOrder asc) {
          _id,
          name,
          slug,
          "productCount": count(*[_type == "product" && references(^._id)])
        }
      `),
      
      // Get price range (min and max prices)
      client.fetch(`
        {
          "minPrice": min(*[_type == "product"].coalesce(discountedPrice, price)),
          "maxPrice": max(*[_type == "product"].coalesce(discountedPrice, price))
        }
      `),
      
      // Get rating statistics
      client.fetch(`
        {
          "avgRating": avg(*[_type == "product" && averageRating > 0].averageRating),
          "ratingCounts": {
            "5star": count(*[_type == "product" && averageRating >= 4.5]),
            "4star": count(*[_type == "product" && averageRating >= 3.5 && averageRating < 4.5]),
            "3star": count(*[_type == "product" && averageRating >= 2.5 && averageRating < 3.5]),
            "2star": count(*[_type == "product" && averageRating >= 1.5 && averageRating < 2.5]),
            "1star": count(*[_type == "product" && averageRating >= 0.5 && averageRating < 1.5])
          }
        }
      `)
    ]);

    // Filter out categories and brands with no products
    const activeCategories = categories.filter((cat: any) => cat.productCount > 0);
    const activeBrands = brands.filter((brand: any) => brand.productCount > 0);

    return NextResponse.json({
      success: true,
      data: {
        categories: activeCategories,
        brands: activeBrands,
        priceRange: {
          min: Math.floor(priceRange.minPrice || 0),
          max: Math.ceil(priceRange.maxPrice || 1000)
        },
        ratings: {
          average: Math.round((ratingStats.avgRating || 0) * 10) / 10,
          counts: ratingStats.ratingCounts
        },
        sortOptions: [
          { value: 'relevance', label: 'Relevance', default: true },
          { value: 'popularity', label: 'Most Popular' },
          { value: 'newest', label: 'Newest First' },
          { value: 'price_asc', label: 'Price: Low to High' },
          { value: 'price_desc', label: 'Price: High to Low' },
          { value: 'rating', label: 'Highest Rated' },
          { value: 'name', label: 'Name A-Z' }
        ]
      }
    });

  } catch (error) {
    console.error('Filter options API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to get filter options',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}