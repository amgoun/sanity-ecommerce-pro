import { NextRequest, NextResponse } from 'next/server';
import { serverClient } from '@/sanity/lib/serverClient';

export async function POST(request: NextRequest) {
  try {
    // Add better error handling for JSON parsing
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      return NextResponse.json({ error: 'Invalid JSON in request body' }, { status: 400 });
    }

    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate order number
    const orderNumber = `TEST-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // First, get a real product to reference
    const products = await serverClient.fetch('*[_type == "product"][0]');
    
    if (!products) {
      throw new Error('No products found in Sanity');
    }

    // Create a simple test order using server client
    const order = await serverClient.create({
      _type: 'order',
      orderNumber,
      customer: {
        name: 'Test Customer',
        email: email,
        phone: '123-456-7890',
      },
      items: [
        {
          product: {
            _type: 'reference',
            _ref: products._id // Use the real product ID
          },
          quantity: 1,
          price: 10.00,
          total: 10.00
        }
      ],
      pricing: {
        subtotal: 10.00,
        shipping: 0,
        tax: 0,
        discount: 0,
        total: 10.00
      },
      shippingAddress: {
        street: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        zipCode: '12345',
        country: 'Test Country'
      },
      billingAddress: {
        street: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        zipCode: '12345',
        country: 'Test Country'
      },
      status: 'pending',
      paymentStatus: 'paid',
      paymentMethod: 'stripe',
      shippingMethod: 'standard',
      paymentIntentId: 'test-payment-intent',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    console.log('Test order created:', order);

    return NextResponse.json({ 
      success: true, 
      order: {
        _id: order._id,
        orderNumber: order.orderNumber
      }
    });
  } catch (error) {
    console.error('Error creating test order:', error);
    return NextResponse.json({ 
      error: 'Failed to create test order',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
