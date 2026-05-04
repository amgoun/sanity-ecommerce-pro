import { NextRequest, NextResponse } from 'next/server';
import { serverClient } from '@/sanity/lib/serverClient';

export async function GET(request: NextRequest) {
  try {
    // Get all products from Sanity
    const products = await serverClient.fetch(`
      *[_type == "product"] {
        _id,
        title,
        slug,
        price
      }
    `);

    return NextResponse.json({
      success: true,
      products,
      count: products.length
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
