import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = (page - 1) * limit;

    // Fetch orders from Sanity based on customer email
    const orders = await client.fetch(`
      *[_type == "order" && customer.email == $email] | order(createdAt desc) [$offset...$end] {
        _id,
        orderNumber,
        customer,
        items[] {
          product-> {
            _id,
            name,
            slug,
            images[0]
          },
          quantity,
          price,
          total
        },
        pricing,
        status,
        paymentStatus,
        paymentMethod,
        shippingMethod,
        trackingNumber,
        createdAt,
        updatedAt
      }
    `, { 
      email: userId, // Using userId as email for now
      offset,
      end: offset + limit
    });

    // Get total count for pagination
    const totalCount = await client.fetch(`
      count(*[_type == "order" && customer.email == $email])
    `, { email: userId });

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
