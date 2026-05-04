import { NextRequest, NextResponse } from 'next/server';
import { serverClient } from '@/sanity/lib/serverClient';

export async function GET(request: NextRequest) {
  try {
    // Test basic Sanity connection
    const result = await serverClient.fetch('*[_type == "product"][0..1]');
    
    return NextResponse.json({
      success: true,
      message: 'Sanity connection is working',
      productsFound: result.length,
      environment: {
        projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
        hasToken: !!process.env.SANITY_API_TOKEN
      }
    });
  } catch (error) {
    console.error('Sanity health check failed:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      environment: {
        projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
        hasToken: !!process.env.SANITY_API_TOKEN
      }
    }, { status: 500 });
  }
}
