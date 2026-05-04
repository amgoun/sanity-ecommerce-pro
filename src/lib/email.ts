import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface OrderEmailData {
  orderNumber: string;
  customerEmail: string;
  customerName?: string;
  items: Array<{
    productName: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  pricing: {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  };
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  orderDate: string;
}

export const sendOrderConfirmationEmail = async (orderData: OrderEmailData) => {
  try {
    const { data, error } = await resend.emails.send({
      from: 'NovaShop <onboarding@resend.dev>', // Using Resend's default domain for testing
      to: [orderData.customerEmail],
      subject: `Order Confirmation - ${orderData.orderNumber}`,
      html: generateOrderConfirmationHTML(orderData),
    });

    if (error) {
      console.error('Error sending order confirmation email:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log('Order confirmation email sent successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Error in sendOrderConfirmationEmail:', error);
    throw error;
  }
};

export const sendOrderStatusUpdateEmail = async (
  orderData: OrderEmailData,
  newStatus: string,
  trackingNumber?: string
) => {
  try {
    const statusMessages = {
      processing: 'Your order is now being processed',
      shipped: 'Your order has been shipped',
      delivered: 'Your order has been delivered',
      cancelled: 'Your order has been cancelled',
    };

    const subject = `Order Update - ${orderData.orderNumber} - ${statusMessages[newStatus as keyof typeof statusMessages] || 'Status Updated'}`;

    const { data, error } = await resend.emails.send({
      from: 'NovaShop <onboarding@resend.dev>', // Using Resend's default domain for testing
      to: [orderData.customerEmail],
      subject,
      html: generateOrderStatusUpdateHTML(orderData, newStatus, trackingNumber),
    });

    if (error) {
      console.error('Error sending order status update email:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log('Order status update email sent successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Error in sendOrderStatusUpdateEmail:', error);
    throw error;
  }
};

const generateOrderConfirmationHTML = (orderData: OrderEmailData): string => {
  const itemsHTML = orderData.items.map(item => `
    <tr style="border-bottom: 1px solid #eee;">
      <td style="padding: 12px 0; font-weight: 500;">${item.productName}</td>
      <td style="padding: 12px 0; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px 0; text-align: right;">$${item.price.toFixed(2)}</td>
      <td style="padding: 12px 0; text-align: right; font-weight: 500;">$${item.total.toFixed(2)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation</title>
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #3C50E0;">
        <h1 style="color: #3C50E0; margin: 0; font-size: 28px;">NovaShop</h1>
        <p style="color: #666; margin: 5px 0 0 0;">Modern E-Commerce Platform</p>
      </div>

      <!-- Order Confirmation -->
      <div style="background: #f8f9ff; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
        <h2 style="color: #3C50E0; margin: 0 0 10px 0;">Order Confirmed! 🎉</h2>
        <p style="margin: 0; font-size: 16px;">Thank you for your order. We've received your payment and will process your order shortly.</p>
      </div>

      <!-- Order Details -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Order Details</h3>
        <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="font-weight: 500;">Order Number:</span>
            <span style="color: #3C50E0; font-weight: 600;">${orderData.orderNumber}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="font-weight: 500;">Order Date:</span>
            <span>${orderData.orderDate}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="font-weight: 500;">Payment Method:</span>
            <span style="text-transform: capitalize;">${orderData.paymentMethod}</span>
          </div>
        </div>
      </div>

      <!-- Order Items -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Items Ordered</h3>
        <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #f8f9ff;">
                <th style="padding: 15px 12px; text-align: left; font-weight: 600; color: #333;">Product</th>
                <th style="padding: 15px 12px; text-align: center; font-weight: 600; color: #333;">Qty</th>
                <th style="padding: 15px 12px; text-align: right; font-weight: 600; color: #333;">Price</th>
                <th style="padding: 15px 12px; text-align: right; font-weight: 600; color: #333;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHTML}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Order Summary -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Order Summary</h3>
        <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span>Subtotal:</span>
            <span>$${orderData.pricing.subtotal.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span>Shipping:</span>
            <span>$${orderData.pricing.shipping.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span>Tax:</span>
            <span>$${orderData.pricing.tax.toFixed(2)}</span>
          </div>
          <hr style="margin: 15px 0; border: none; border-top: 1px solid #eee;">
          <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 18px; color: #3C50E0;">
            <span>Total:</span>
            <span>$${orderData.pricing.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <!-- Shipping Address -->
      ${orderData.shippingAddress ? `
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Shipping Address</h3>
        <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px;">
          <p style="margin: 0; line-height: 1.5;">
            ${orderData.shippingAddress.street}<br>
            ${orderData.shippingAddress.city}, ${orderData.shippingAddress.state} ${orderData.shippingAddress.zipCode}<br>
            ${orderData.shippingAddress.country}
          </p>
        </div>
      </div>
      ` : ''}

      <!-- What's Next -->
      <div style="background: #f0f9ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 20px; margin-bottom: 30px;">
        <h3 style="color: #1e40af; margin: 0 0 10px 0; font-size: 16px;">What's Next?</h3>
        <ul style="margin: 0; padding-left: 20px; color: #374151;">
          <li>We'll process your order within 1-2 business days</li>
          <li>You'll receive a shipping confirmation with tracking information</li>
          <li>Your order will be delivered within 3-7 business days</li>
        </ul>
      </div>

      <!-- Support -->
      <div style="text-align: center; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #666; margin: 0 0 10px 0;">Need help with your order?</p>
        <p style="margin: 0;">
          <a href="mailto:support@novashop.com" style="color: #3C50E0; text-decoration: none;">Contact Support</a> |
          <a href="#" style="color: #3C50E0; text-decoration: none;">Track Your Order</a>
        </p>
      </div>

      <!-- Footer -->
      <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
        <p style="margin: 0;">© 2024 NovaShop. All rights reserved.</p>
        <p style="margin: 5px 0 0 0;">This email was sent to ${orderData.customerEmail}</p>
      </div>

    </body>
    </html>
  `;
};

const generateOrderStatusUpdateHTML = (
  orderData: OrderEmailData,
  newStatus: string,
  trackingNumber?: string
): string => {
  const statusInfo = {
    processing: {
      title: 'Order Processing',
      message: 'Great news! Your order is now being processed by our team.',
      color: '#f59e0b',
      icon: '⚡'
    },
    shipped: {
      title: 'Order Shipped',
      message: 'Your order is on its way! We\'ve handed it over to our shipping partner.',
      color: '#3b82f6',
      icon: '🚚'
    },
    delivered: {
      title: 'Order Delivered',
      message: 'Your order has been successfully delivered. We hope you love your purchase!',
      color: '#10b981',
      icon: '📦'
    },
    cancelled: {
      title: 'Order Cancelled',
      message: 'Your order has been cancelled. If you have any questions, please contact our support team.',
      color: '#ef4444',
      icon: '❌'
    }
  };

  const status = statusInfo[newStatus as keyof typeof statusInfo] || {
    title: 'Order Update',
    message: 'There\'s an update on your order.',
    color: '#6b7280',
    icon: '📋'
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Update</title>
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #3C50E0;">
        <h1 style="color: #3C50E0; margin: 0; font-size: 28px;">NovaShop</h1>
        <p style="color: #666; margin: 5px 0 0 0;">Modern E-Commerce Platform</p>
      </div>

      <!-- Status Update -->
      <div style="background: ${status.color}15; border: 1px solid ${status.color}40; border-radius: 8px; padding: 20px; margin-bottom: 30px; text-align: center;">
        <div style="font-size: 48px; margin-bottom: 10px;">${status.icon}</div>
        <h2 style="color: ${status.color}; margin: 0 0 10px 0;">${status.title}</h2>
        <p style="margin: 0; font-size: 16px;">${status.message}</p>
      </div>

      <!-- Order Info -->
      <div style="background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px; margin-bottom: 30px;">
        <h3 style="color: #333; margin: 0 0 15px 0;">Order Information</h3>
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
          <span style="font-weight: 500;">Order Number:</span>
          <span style="color: #3C50E0; font-weight: 600;">${orderData.orderNumber}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
          <span style="font-weight: 500;">Status:</span>
          <span style="color: ${status.color}; font-weight: 600; text-transform: capitalize;">${newStatus}</span>
        </div>
        ${trackingNumber ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
          <span style="font-weight: 500;">Tracking Number:</span>
          <span style="font-weight: 600;">${trackingNumber}</span>
        </div>
        ` : ''}
      </div>

      ${trackingNumber ? `
      <!-- Tracking Info -->
      <div style="background: #f0f9ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 20px; margin-bottom: 30px; text-align: center;">
        <h3 style="color: #1e40af; margin: 0 0 15px 0;">Track Your Package</h3>
        <p style="margin: 0 0 15px 0;">Use the tracking number above to monitor your shipment's progress.</p>
        <a href="#" style="background: #3C50E0; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 500;">Track Package</a>
      </div>
      ` : ''}

      <!-- Support -->
      <div style="text-align: center; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #666; margin: 0 0 10px 0;">Questions about your order?</p>
        <p style="margin: 0;">
          <a href="mailto:support@novashop.com" style="color: #3C50E0; text-decoration: none;">Contact Support</a>
        </p>
      </div>

      <!-- Footer -->
      <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
        <p style="margin: 0;">© 2024 NovaShop. All rights reserved.</p>
        <p style="margin: 5px 0 0 0;">This email was sent to ${orderData.customerEmail}</p>
      </div>

    </body>
    </html>
  `;
};
