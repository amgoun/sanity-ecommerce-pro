import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { serverClient } from '@/sanity/lib/serverClient';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get('stripe-signature')!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    console.log('Stripe webhook received:', event.type);

    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.payment_failed':
        await handlePaymentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.canceled':
        await handlePaymentCanceled(event.data.object as Stripe.PaymentIntent);
        break;
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

async function handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  try {
    console.log('Payment succeeded:', paymentIntent.id);

    // Find the order by payment intent ID
    const order = await serverClient.fetch(`
      *[_type == "order" && paymentIntentId == $paymentIntentId][0] {
        _id,
        orderNumber,
        paymentStatus
      }
    `, { paymentIntentId: paymentIntent.id });

    if (!order) {
      console.error('Order not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update order payment status to paid
    if (order.paymentStatus !== 'paid') {
      await serverClient
        .patch(order._id)
        .set({
          paymentStatus: 'paid',
          status: 'processing', // Move order to processing after successful payment
          updatedAt: new Date().toISOString()
        })
        .commit();

      console.log(`Order ${order.orderNumber} payment status updated to paid`);
    }
  } catch (error) {
    console.error('Error handling payment succeeded:', error);
  }
}

async function handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
  try {
    console.log('Payment failed:', paymentIntent.id);

    // Find the order by payment intent ID
    const order = await serverClient.fetch(`
      *[_type == "order" && paymentIntentId == $paymentIntentId][0] {
        _id,
        orderNumber
      }
    `, { paymentIntentId: paymentIntent.id });

    if (!order) {
      console.error('Order not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update order payment status to failed
    await serverClient
      .patch(order._id)
      .set({
        paymentStatus: 'failed',
        updatedAt: new Date().toISOString()
      })
      .commit();

    console.log(`Order ${order.orderNumber} payment status updated to failed`);
  } catch (error) {
    console.error('Error handling payment failed:', error);
  }
}

async function handlePaymentCanceled(paymentIntent: Stripe.PaymentIntent) {
  try {
    console.log('Payment canceled:', paymentIntent.id);

    // Find the order by payment intent ID
    const order = await serverClient.fetch(`
      *[_type == "order" && paymentIntentId == $paymentIntentId][0] {
        _id,
        orderNumber
      }
    `, { paymentIntentId: paymentIntent.id });

    if (!order) {
      console.error('Order not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update order status to cancelled
    await serverClient
      .patch(order._id)
      .set({
        paymentStatus: 'failed',
        status: 'cancelled',
        updatedAt: new Date().toISOString()
      })
      .commit();

    console.log(`Order ${order.orderNumber} status updated to cancelled`);
  } catch (error) {
    console.error('Error handling payment canceled:', error);
  }
}
