import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Search parameters
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const brand = searchParams.get('brand') || '';
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : null;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : null;
    const minRating = searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : null;
    const sortBy = searchParams.get('sortBy') || 'relevance';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const offset = (page - 1) * limit;

    console.log('Search request:', {
      query, category, brand, minPrice, maxPrice, minRating, sortBy, page, limit
    });

    // Build the GROQ query
    let groqQuery = '*[_type == "product"';
    const queryParams: any = {};
    const conditions = [];

    // Text search
    if (query) {
      conditions.push('(title match $query + "*" || description match $query + "*")');
      queryParams.query = query;
    }

    // Category filter
    if (category) {
      conditions.push('category->title == $category');
      queryParams.category = category;
    }

    // Brand filter
    if (brand) {
      conditions.push('brand->name == $brand');
      queryParams.brand = brand;
    }

    // Price range filter
    if (minPrice !== null) {
      conditions.push('(discountedPrice >= $minPrice || (discountedPrice == null && price >= $minPrice))');
      queryParams.minPrice = minPrice;
    }
    if (maxPrice !== null) {
      conditions.push('(discountedPrice <= $maxPrice || (discountedPrice == null && price <= $maxPrice))');
      queryParams.maxPrice = maxPrice;
    }

    // Rating filter
    if (minRating !== null) {
      conditions.push('averageRating >= $minRating');
      queryParams.minRating = minRating;
    }

    // Add conditions to query
    if (conditions.length > 0) {
      groqQuery += ' && ' + conditions.join(' && ');
    }

    groqQuery += ']';

    // Add sorting
    let sortClause = '';
    switch (sortBy) {
      case 'price_asc':
        sortClause = ' | order(coalesce(discountedPrice, price) asc)';
        break;
      case 'price_desc':
        sortClause = ' | order(coalesce(discountedPrice, price) desc)';
        break;
      case 'rating':
        sortClause = ' | order(averageRating desc, totalReviews desc)';
        break;
      case 'newest':
        sortClause = ' | order(publishedAt desc)';
        break;
      case 'popularity':
        sortClause = ' | order(salesCount desc, totalReviews desc)';
        break;
      case 'name':
        sortClause = ' | order(title asc)';
        break;
      default: // relevance
        if (query) {
          // For text search, order by relevance (boost exact matches)
          sortClause = ' | order(title match $query desc, salesCount desc)';
        } else {
          // Default to popularity when no search query
          sortClause = ' | order(salesCount desc, averageRating desc)';
        }
    }

    // Add fields to select
    const fieldsQuery = ` {
      _id,
      title,
      slug,
      description,
      price,
      discountedPrice,
      sku,
      stock,
      "category": category->title,
      "categorySlug": category->slug.current,
      "brand": brand->name,
      "brandSlug": brand->slug.current,
      images,
      averageRating,
      totalReviews,
      isFeatured,
      isOnSale,
      tags,
      publishedAt,
      salesCount
    }`;

    // Complete query with pagination
    const finalQuery = groqQuery + sortClause + fieldsQuery + `[${offset}...${offset + limit}]`;
    const countQuery = `count(${groqQuery})`;

    console.log('Final GROQ query:', finalQuery);
    console.log('Query params:', queryParams);

    // Execute queries
    const [products, totalCount] = await Promise.all([
      client.fetch(finalQuery, queryParams),
      client.fetch(countQuery, queryParams)
    ]);

    // Transform products with image URLs
    const transformedProducts = products.map((product: any) => ({
      ...product,
      imgs: {
        thumbnails: product.images?.thumbnails?.map((img: any) => 
          urlFor(img).width(300).height(300).url()
        ) || [],
        previews: product.images?.previews?.map((img: any) => 
          urlFor(img).width(600).height(600).url()
        ) || []
      }
    }));

    // Calculate pagination info
    const totalPages = Math.ceil(totalCount / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return NextResponse.json({
      success: true,
      data: {
        products: transformedProducts,
        pagination: {
          page,
          limit,
          total: totalCount,
          totalPages,
          hasNextPage,
          hasPrevPage
        },
        filters: {
          query,
          category,
          brand,
          minPrice,
          maxPrice,
          minRating,
          sortBy
        }
      }
    });

  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Search failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}