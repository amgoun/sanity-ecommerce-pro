import { NextRequest, NextResponse } from 'next/server';
import { serverClient } from '@/sanity/lib/serverClient';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Fetch guest orders from Sanity based on email
    console.log('Looking up orders for email:', email);
    
    const orders = await serverClient.fetch(`
      *[_type == "order" && customer.email == $email] | order(createdAt desc) {
        _id,
        orderNumber,
        customer,
        items[] {
          product-> {
            _id,
            title,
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
    `, { email });

    console.log('Found orders:', orders.length, 'for email:', email);

    return NextResponse.json({
      orders,
      count: orders.length
    });
  } catch (error) {
    console.error('Error fetching guest orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
