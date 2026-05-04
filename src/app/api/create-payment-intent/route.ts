import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_API_KEY!, {
  apiVersion: '2025-08-27.basil',
});

export async function POST(request: NextRequest) {
  try {
    const { amount, currency = 'usd' } = await request.json();

    // Validate amount (minimum $10.00)
    if (!amount || amount < 10) {
      return NextResponse.json(
        { error: 'Invalid amount. Minimum amount is $10.00' },
        { status: 400 }
      );
    }

    // Create payment intent with automatic payment methods
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      automatic_payment_methods: { 
        enabled: true 
      },
      metadata: {
        source: 'ecommerce-checkout',
        timestamp: new Date().toISOString(),
      },
    });

    if (!paymentIntent.client_secret || !paymentIntent.id) {
      return NextResponse.json(
        { error: 'Payment intent created but missing required fields.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    );
  }
}
