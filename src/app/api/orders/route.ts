import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { client } from '@/sanity/lib/client';
import { serverClient } from '@/sanity/lib/serverClient';
import { sendOrderConfirmationEmail, OrderEmailData } from '@/lib/email';

// Helper function to reduce product stock
async function reduceProductStock(items: any[]) {
  const stockUpdates = [];
  
  for (const item of items) {
    const productId = String(item.productId);
    
    // Only update stock for Sanity products (long string IDs)
    if (typeof productId === 'string' && productId.length > 10) {
      try {
        // Get current stock
        const product = await client.fetch(`*[_type == "product" && _id == $id][0]{ stock }`, { id: productId });
        
        if (product && product.stock >= item.quantity) {
          // Reduce stock
          const newStock = product.stock - item.quantity;
          stockUpdates.push(
            serverClient
              .patch(productId)
              .set({ stock: newStock })
              .commit()
          );
          
          console.log(`Reducing stock for product ${productId}: ${product.stock} -> ${newStock}`);
        } else {
          console.warn(`Insufficient stock for product ${productId}. Current: ${product?.stock || 0}, Requested: ${item.quantity}`);
        }
      } catch (error) {
        console.error(`Error processing stock for product ${productId}:`, error);
      }
    }
  }
  
  // Execute all stock updates
  if (stockUpdates.length > 0) {
    await Promise.all(stockUpdates);
  }
}

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ 
        error: 'Authentication required to view orders',
        requiresAuth: true 
      }, { status: 401 });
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

export async function POST(request: NextRequest) {
  let body: any = null;
  try {
    const { userId } = await auth();
    body = await request.json();
    console.log('Order creation request received:', { userId, body });
    
    const { 
      items, 
      pricing, 
      paymentMethod, 
      shippingMethod, 
      shippingAddress,
      paymentIntentId,
      customerEmail // For guest orders
    } = body;

    // For guest orders, we need customer email
    if (!userId && !customerEmail) {
      return NextResponse.json({ 
        error: 'Customer email is required for guest orders' 
      }, { status: 400 });
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order in Sanity using server client with write permissions
    console.log('Creating order in Sanity with data:', {
      orderNumber,
      customerEmail: userId || customerEmail,
      itemsCount: items.length,
      total: pricing.total
    });

    // Check if we're using Sanity products or static data
    const isSanityProduct = (id: string | number) => {
      // Sanity IDs are typically long strings, static IDs are numbers or short strings
      return typeof id === 'string' && id.length > 10;
    };

    const order = await serverClient.create({
      _type: 'order',
      orderNumber,
      customer: {
        name: 'Guest Customer', // Default name for guest orders
        email: userId || customerEmail, // Use userId for logged-in users, email for guests
        phone: '',
      },
      items: items.map((item: any) => {
        const productId = String(item.productId);
        
        // Only create reference if it's a valid Sanity product ID
        if (isSanityProduct(productId)) {
          return {
        product: {
          _type: 'reference',
              _ref: productId
        },
        quantity: item.quantity,
        price: item.price,
        total: item.total
          };
        } else {
          // For static/demo products, store as plain data without reference
          return {
            productName: item.title || 'Demo Product',
            productId: productId,
            quantity: item.quantity,
            price: item.price,
            total: item.total
          };
        }
      }),
      pricing: {
        subtotal: pricing.subtotal,
        shipping: pricing.shipping || 0,
        tax: pricing.tax || 0,
        discount: pricing.discount || 0,
        total: pricing.total
      },
      shippingAddress: {
        street: 'Default Street',
        city: 'Default City',
        state: 'Default State',
        zipCode: '12345',
        country: 'Default Country'
      },
      billingAddress: {
        street: 'Default Street',
        city: 'Default City',
        state: 'Default State',
        zipCode: '12345',
        country: 'Default Country'
      },
      status: 'pending', // Order fulfillment status (managed by admin)
      paymentStatus: 'pending', // Payment status (managed by payment system)
      paymentMethod,
      shippingMethod,
      paymentIntentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    console.log('Order created successfully:', order);

    // Send order confirmation email (don't block order creation if email fails)
    try {
      const emailData: OrderEmailData = {
        orderNumber: order.orderNumber,
        customerEmail: userId || customerEmail,
        customerName: 'Guest Customer', // You can enhance this with real customer data
        items: items.map((item: any) => ({
          productName: item.title || 'Product',
          quantity: item.quantity,
          price: item.price,
          total: item.total
        })),
        pricing: {
          subtotal: pricing.subtotal,
          shipping: pricing.shipping || 0,
          tax: pricing.tax || 0,
          total: pricing.total
        },
        shippingAddress: {
          street: 'Default Street', // You can get this from actual form data
          city: 'Default City',
          state: 'Default State',
          zipCode: '12345',
          country: 'Default Country'
        },
        paymentMethod: paymentMethod,
        orderDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      };

      await sendOrderConfirmationEmail(emailData);
      console.log('Order confirmation email sent successfully');
    } catch (emailError) {
      console.error('Failed to send order confirmation email (non-blocking):', emailError);
      // Don't fail the order creation if email fails
    }

    // Reduce stock for Sanity products (don't block order creation if this fails)
    try {
      await reduceProductStock(items);
      console.log('Product stock updated successfully');
    } catch (stockError) {
      console.error('Failed to update product stock (non-blocking):', stockError);
      // Don't fail the order creation if stock update fails
    }

    return NextResponse.json({ 
      success: true, 
      order: {
        _id: order._id,
        orderNumber: order.orderNumber
      }
    });
  } catch (error) {
    console.error('Error creating order:', error);
    console.error('Request body that failed:', body);
    return NextResponse.json({ 
      error: 'Failed to create order',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}