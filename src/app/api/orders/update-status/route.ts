import { NextRequest, NextResponse } from 'next/server';
import { serverClient } from '@/sanity/lib/serverClient';
import { client } from '@/sanity/lib/client';
import { sendOrderStatusUpdateEmail, OrderEmailData } from '@/lib/email';

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderId, status, trackingNumber } = body;

    if (!orderId || !status) {
      return NextResponse.json({ 
        error: 'Order ID and status are required' 
      }, { status: 400 });
    }

    // Support both payment status updates and order status updates
    const validPaymentStatuses = ['paid', 'failed'];
    const validOrderStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const isPaymentStatus = validPaymentStatuses.includes(status);
    const isOrderStatus = validOrderStatuses.includes(status);

    if (!isPaymentStatus && !isOrderStatus) {
      return NextResponse.json({ 
        error: `Status must be one of: ${[...validPaymentStatuses, ...validOrderStatuses].join(', ')}` 
      }, { status: 400 });
    }

    console.log('Updating order status:', { orderId, status, trackingNumber });

    // Prepare update data
    const updateData: any = {
      updatedAt: new Date().toISOString()
    };

    if (isPaymentStatus) {
      updateData.paymentStatus = status;
    } else if (isOrderStatus) {
      updateData.status = status;
      if (trackingNumber) {
        updateData.trackingNumber = trackingNumber;
      }
    }

    // Update the order in Sanity
    const updatedOrder = await serverClient
      .patch(orderId)
      .set(updateData)
      .commit();

    console.log('Order status updated successfully:', updatedOrder);

    // Send status update email for order status changes (not payment status)
    if (isOrderStatus && ['processing', 'shipped', 'delivered', 'cancelled'].includes(status)) {
      try {
        // Get full order details for email
        const fullOrder = await client.fetch(`
          *[_type == "order" && _id == $orderId][0] {
            orderNumber,
            customer,
            items[] {
              productName,
              "productTitle": product->title,
              quantity,
              price,
              total
            },
            pricing,
            shippingAddress,
            paymentMethod,
            createdAt
          }
        `, { orderId });

        if (fullOrder && fullOrder.customer?.email) {
          const emailData: OrderEmailData = {
            orderNumber: fullOrder.orderNumber,
            customerEmail: fullOrder.customer.email,
            customerName: fullOrder.customer.name || 'Customer',
            items: fullOrder.items.map((item: any) => ({
              productName: item.productName || item.productTitle || 'Product',
              quantity: item.quantity,
              price: item.price,
              total: item.total
            })),
            pricing: fullOrder.pricing,
            shippingAddress: fullOrder.shippingAddress,
            paymentMethod: fullOrder.paymentMethod,
            orderDate: new Date(fullOrder.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })
          };

          await sendOrderStatusUpdateEmail(emailData, status, trackingNumber);
          console.log('Order status update email sent successfully');
        }
      } catch (emailError) {
        console.error('Failed to send order status update email (non-blocking):', emailError);
        // Don't fail the status update if email fails
      }
    }

    return NextResponse.json({ 
      success: true, 
      order: updatedOrder 
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    return NextResponse.json({ 
      error: 'Failed to update order status',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
