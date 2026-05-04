import { NextRequest, NextResponse } from 'next/server';
import { sendOrderConfirmationEmail, sendOrderStatusUpdateEmail, OrderEmailData } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, orderData, newStatus, trackingNumber } = body;

    if (!type || !orderData) {
      return NextResponse.json({ 
        error: 'Missing required fields: type and orderData' 
      }, { status: 400 });
    }

    let result;

    switch (type) {
      case 'order_confirmation':
        result = await sendOrderConfirmationEmail(orderData as OrderEmailData);
        break;
      
      case 'status_update':
        if (!newStatus) {
          return NextResponse.json({ 
            error: 'Missing newStatus for status update email' 
          }, { status: 400 });
        }
        result = await sendOrderStatusUpdateEmail(orderData as OrderEmailData, newStatus, trackingNumber);
        break;
      
      default:
        return NextResponse.json({ 
          error: 'Invalid email type. Supported types: order_confirmation, status_update' 
        }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Email sent successfully',
      data: result.data 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ 
      error: 'Failed to send email',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
